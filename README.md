# Notes Application (NestJS + Angular)

This is a single-page web application (SPA) that allows users to create, edit, archive, unarchive, and delete notes. Notes can be associated with categories and filtered by them.

The application consists of two main services (frontend and backend) and a database, all orchestrated using Docker Compose for easy deployment in development and production environments.

##  Architecture

The application follows a Single Page Application (SPA) architecture, where the frontend and backend are completely separate applications:

* **Frontend**: Developed with **Angular** for the user interface. It utilizes the Angular Component Dev Kit (CDK) for the board's drag-and-drop functionality.
* **Backend**: Developed with **NestJS**, a progressive Node.js framework, which exposes a RESTful API for managing notes and categories.
* **Database**: **PostgreSQL** for data persistence, managed by **TypeORM** in the backend.

All services run in Docker containers and are managed by Docker Compose.

##  Technologies and Versions

Here are the specific technologies and their versions used in this project based on the configuration files:

**Runtimes & Languages:**

* **Node.js**: `v18.x` or higher is recommended for local development.
* **TypeScript**: `5.7.3` for the Backend and `~5.9.2` for the Frontend.

**Frameworks & Libraries (Backend - NestJS):**

* **NestJS Core/Common**: `^11.0.1`.
* **TypeORM**: `^0.3.28`.
* **PostgreSQL Driver**: `pg@^8.18.0`.
* **Validation**: `class-validator@^0.14.3` and `class-transformer@^0.5.1`.

**Frameworks & Libraries (Frontend - Angular):**

* **Angular**: `^20.3.0`.
* **Angular CDK**: `^20.2.14`.
* **FontAwesome**: `@fortawesome/angular-fontawesome@^4.0.0`.
* **RxJS**: `~7.8.0`.

**Database:**

* **PostgreSQL**: `postgres:13` (default Docker image version).

##  Prerequisites

Before running the application, make sure you have the following installed on your system:

* **Git**: To clone the repository.
* **Docker Desktop**: Includes Docker Engine and Docker Compose.
* **A modern web browser**: (Chrome, Firefox, Edge, Safari).

##  How to Run the Application

The application is started using the provided `run.sh` script, which leverages Docker Compose.

1. **Open a terminal** in the root of your project.

2. **Make the script executable**:

`chmod +x run.sh`

3. **Run the application**:

`./run.sh`

This script verifies Docker is running, builds the images, starts the containers, and synchronizes the database schema.

## Accessing the Application

Once the `run.sh` script has finished and the containers are up:

* **Frontend**: Access the application at: [http://localhost:4200]()
* **Notes API**: The backend notes endpoints are available at: `http://localhost:3000/notes`
* **Categories API**: The backend categories endpoints are available at: `http://localhost:3000/categories`

## Stopping the Application

To stop and clean up the containers and networks created by Docker Compose, run:

docker-compose down

