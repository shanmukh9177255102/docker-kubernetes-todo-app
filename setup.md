
4. Helm Setup Checklist

1. Add GitHub Repository Secrets (Settings -> Secrets and variables -> Actions):
	• DOCKERHUB_USERNAME: Your Docker Hub username.
	• DOCKERHUB_TOKEN: Docker Hub Personal Access Token.
	• KUBE_CONFIG: Base64-decoded contents of your ~/.kube/config file.
	• DB_PASSWORD: Production database password.
2. Test Helm Locally before pushing:bash
helm lint ./helm/todo-app
helm template todo-release ./helm/todo-app

--------
kubernetes setup style


5. Build & Deploy Steps

1. Build and push images:bash
docker build -t your-dockerhub-user/todo-backend:latest ./backend
docker build -t your-dockerhub-user/todo-frontend:latest ./frontend
docker push your-dockerhub-user/todo-backend:latest
docker push your-dockerhub-user/todo-frontend:latest
Use code with caution.
2. Enable NGINX Ingress (if running locally on Minikube: minikube addons enable ingress).
3. Apply manifests:bash
kubectl apply -f k8s/
Use code with caution.
4. Map local DNS: Add 127.0.0.1 todo.local (or your Minikube/LoadBalancer IP) to /etc/hosts and open http://todo.local.

-----------------
(Note: Ensure "proxy": "http://localhost:5000" is set in frontend/package.json so React's dev server forwards /api calls to Express during local and CI E2E runs.)


----------
helm install todo-app ./helm/todo-app -f values.dev.yaml

helm install todo-app ./helm/todo-app -f values.prod.yaml

------------
https://hub.docker.com/repository/docker/shanmukha73/todo-frontend/general
https://hub.docker.com/repository/docker/shanmukha73/todo-backend/general






