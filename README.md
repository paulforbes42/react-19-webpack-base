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

# Documentation

For detailed information about this project, see the following documentation:

* **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Project architecture, structure, and design patterns
* **[DEVELOPMENT.md](./DEVELOPMENT.md)** - Development workflow, conventions, and best practices
* **[AI_AGENT_GUIDE.md](./AI_AGENT_GUIDE.md)** - Guide for AI agents working with this codebase

> **Note for AI Agents**: This project includes a `.cursorrules` file that provides instructions for AI-assisted development. Cursor and similar AI coding assistants will automatically reference this file.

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