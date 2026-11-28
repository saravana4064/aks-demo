{{- define "task-manager.selectorLabels" -}}
app.kubernetes.io/name: task-manager
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end }}

{{- define "task-manager.labels" -}}
{{ include "task-manager.selectorLabels" . }}
app.kubernetes.io/managed-by: {{ .Release.Service }}
{{- end }}
