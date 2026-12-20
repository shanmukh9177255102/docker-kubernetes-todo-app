docker <object> <cmd> <options>

docker run <image-name>

object -> container, image, network, volume
cmd -> run
options -> --publish

docker container run --publish 8080:80 imagename

--publish hostPort:containerPort

# container cmd's
docker container run --detach --publish 8080:80 image
docker container ls
docke container run --detach --publish 8080:80 --name hello-docker image-name
docker container stop <containerIdentifier>
docker container kill containerId
docker container start containerId # restart
docker container restart containerId
docker container ls --all
docker container create --publish 8080:80 image
docker container rm containerId
docker container logs containerId
docker container logs --follow containerId # streaming..

docker container run --rm --detach --publish 8080:80 --name containerId imageName

docker container run --rm -it ubuntu
docker run alpine uname -a # uname -a is cmd inside alpine container.
docker container run --rm busybox sh -c "echo -n mysecret | base64"

echo -n my-secret | base64

# bind mount's volume
store data outside container: container restart, sharing, backup.

docker volume create notes-db
docker volume ls

docker container run --rm -v $(pwd):/zone image-name


--volume <local fs abs directory>:<container fs directory>:<rw access>

# annonymous volume

temporary volumes created automatically by docker when no name specified.
removed when container is deleted.

--volume <conainter-fs-directory>:<rw access>

# image building

docker image build .
docker image build --tag custom-nginx:pack .

# image cmd's

docker image ls
docker image rm imgIdentifier
docker image prune --force

docke image pull nginx:stable

# docker login
# docker image push imgRepo:tag

# networking
docker network ls
driver -> bridge (default), host, null

docker comes with default bridge network, named bridge.

docker network ls
docker network create my-network
docker network connect networkId containeriD
docker network disconnect networkId containeriD
docker network rm networkId
docker container run --network my-network --rm --name alpine -it alpine sh


https://hub.docker.com/repository/docker/shanmukha73/todo-frontend/general
https://hub.docker.com/repository/docker/shanmukha73/todo-backend/general










