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


