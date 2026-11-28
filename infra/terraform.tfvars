location            = "Central US"
resource_group_name = "k2"
cluster_name        = "k2-aks"
dns_prefix          = "k2-aks"
node_count          = 1
vm_size             = "Standard_D2s_v3"
acr_name            = "k2acrrepo"

tags = {
  environment = "k2-dev"
}
