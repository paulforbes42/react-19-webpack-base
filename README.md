# React 19 Webpack Base

Web optimized and ready to develop Single Page Application (SPA).

# Technology

* React 19
* Webpack
* Docker
* Git Actions
* Nginx
* Bootstrap

# Features

* HTML 5 Routing
* Linter
* Unit Testing

# Development

## Run Locally

In order to run the project locally in Docker, execute the following command:

```
docker compose up -d --build
```

Navigate to http://localhost:3003/

## Building the production image locally

```
DOCKER_BUILDKIT=0 docker build -t react-19-webpack-app:latest .
```

### Run on port 80 (as defined in the Dockerfile)

```
docker run -p 80:80 react-19-webpack-app
```