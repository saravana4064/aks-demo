"""In-memory task API."""

import threading
import time
import uuid

from flask import Flask, jsonify, request

app = Flask(__name__)
lock = threading.Lock()
tasks = []


@app.get("/health")
def health():
    return jsonify({"status": "ok"})


@app.get("/api/tasks")
def list_tasks():
    with lock:
        return jsonify(list(tasks))


@app.post("/api/tasks")
def create_task():
    payload = request.get_json(silent=True) or {}
    title = str(payload.get("title", "")).strip()
    if not title:
        return jsonify({"error": "title is required"}), 400
    task = {
        "id": uuid.uuid4().hex[:8],
        "title": title[:200],
        "completed": False,
        "createdAt": int(time.time()),
    }
    with lock:
        tasks.insert(0, task)
    return jsonify(task), 201


@app.patch("/api/tasks/<task_id>")
def update_task(task_id):
    payload = request.get_json(silent=True) or {}
    with lock:
        task = next((item for item in tasks if item["id"] == task_id), None)
        if task is None:
            return jsonify({"error": "not found"}), 404
        if "completed" in payload:
            task["completed"] = bool(payload["completed"])
    return jsonify(task)


@app.delete("/api/tasks/<task_id>")
def delete_task(task_id):
    with lock:
        index = next((i for i, item in enumerate(tasks) if item["id"] == task_id), None)
        if index is None:
            return jsonify({"error": "not found"}), 404
        tasks.pop(index)
    return "", 204


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8080)
