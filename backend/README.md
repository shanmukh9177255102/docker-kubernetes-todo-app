# Run postgres docker container

docker run -d \
  --name my-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=mysecretpassword \
  -e POSTGRES_DB=tododb \
  -p 5432:5432 \
  postgres:18

# post
curl -X POST http://localhost:5005/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Fix ImagePullBackOff on todo-app",
    "completed": false
  }'

# list
curl http://localhost:5005/api/todos


# local
minikube stop
minikube start
docker build -t todo-backend:latest .
docker images
minikube image load todo-backend:latest
minikube image ls
kubectl apply -f k8s

# other ways
kind load docker-image todo-backend:latest

# current clusters
kubectl config get-contexts # minikube
kubectl config current-context

# create new cluster
minikube start -p cluster-two
kubectl config current-context  # cluster-two

# switch to another cluster
kubectl config use-context cluster-two

# load images with cluster profile
minikube image load todo-backend:latest -p cluster-two

# kind: way (kubernetes in docker)
kind load docker-image todo-backend:latest --name cluster-two
kind get clusters
kind create cluster --name cluster-two

# AWS
eksctl create cluster --name cluster-two --region us-east-1

## access backend api (clusterIP, NodePort)
minikube service backend-service -p cluster-two

currently all services use ClusterIP, which assigns private interalIp(10.101.191.13) that only exists inside kubernetes VPN.

port-forward -> creates a temp secure tunnel localMachine port -> cluster port.

kubectl port-forward svc/backend-service 5000:5000
kubectl port-forward svc/postgres-service 5432:5432

http://localhost:5000
http://localhost:5000/api/todos

port -> service accessible in this port for other pods / services inside cluster.
targetPort -> container port
nodePort -> a worker nodes port, this service is also available via nodeip:nodeport




