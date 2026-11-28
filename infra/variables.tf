variable "location" {
  description = "Azure region for all resources."
  type        = string
}

variable "resource_group_name" {
  description = "Name of the resource group that holds the cluster."
  type        = string
}

variable "cluster_name" {
  description = "Name of the AKS cluster."
  type        = string
}

variable "dns_prefix" {
  description = "DNS prefix for the cluster API server. Must be unique in the region."
  type        = string
}

variable "node_count" {
  description = "Number of nodes in the default node pool."
  type        = number
}

variable "vm_size" {
  description = "VM size for the default node pool."
  type        = string
}

variable "acr_name" {
  description = "Globally unique Azure Container Registry name. Letters and numbers only."
  type        = string
}

variable "tags" {
  description = "Tags applied to the resource group and cluster."
  type        = map(string)
  default     = {}
}
