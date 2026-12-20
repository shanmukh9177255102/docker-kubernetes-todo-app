#!/bin/bash

# Set Docker Hub username
DOCKER_USERNAME="shanmukha73"

# Set mode (default: production)
MODE=${1:-prod}

# Get the directory of the script
SCRIPT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)

# Paths relative to the script directory
BACKEND_PATH="$SCRIPT_DIR/../backend"
FRONTEND_PATH="$SCRIPT_DIR/../frontend"
HELM_PATH="$SCRIPT_DIR/../helm/todo-app"

# Function to build Docker images
build_images() {
  echo "Building backend image..."
  docker build -t todo-app-backend:latest $BACKEND_PATH || exit 1

  echo "Building frontend image..."
  docker build -t todo-app-frontend:latest $FRONTEND_PATH || exit 1
}

# Function to push Docker images
push_images() {
  echo "Pushing backend image to Docker Hub..."
  docker tag todo-backend:latest $DOCKER_USERNAME/todo-backend:latest
  docker push $DOCKER_USERNAME/todo-backend:latest || exit 1

  echo "Pushing frontend image to Docker Hub..."
  docker tag todo-frontend:latest $DOCKER_USERNAME/todo-frontend:latest
  docker push $DOCKER_USERNAME/todo-frontend:latest || exit 1
}

# Function to validate Helm chart
validate_helm() {
  echo "Validating Helm chart..."
  helm lint $HELM_PATH || exit 1
}

# Function to deploy with Helm
deploy_helm() {
  echo "Deploying application with Helm..."
  helm upgrade --install todo-app $HELM_PATH --namespace todo-app --create-namespace || exit 1
}

# Main script logic
if [ "$MODE" == "dev" ]; then
  echo "Running in Dev mode..."
  build_images
  echo "Skipping image push in Dev mode."
  echo "Loading images into Kubernetes cluster..."
  minikube image load todo-app-backend:latest || exit 1
  minikube image load todo-app-frontend:latest || exit 1
else
  echo "Running in Production mode..."
  build_images
  push_images
fi

# Validate Helm chart
validate_helm

# Deploy with Helm
deploy_helm

echo "Build, validation, and deployment completed successfully!"