# Product Application (React + Spring Boot)

A simple full-stack application that demonstrates a React frontend communicating with a Spring Boot backend backed by a PostgreSQL database.

Each product has a single field: `name`.

---

## Architecture Overview

```
React (TypeScript, Vite)
        ↓ HTTP (REST)
Spring Boot (Java, Gradle)
        ↓ JPA
PostgreSQL
```

---

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Axios
- CSS (separate stylesheet)

### Backend
- Java 17
- Spring Boot
- Spring Web
- Spring Data JPA
- PostgreSQL
- Gradle

### Infrastructure
- Docker (for local PostgreSQL)

---

## Features

- List products
- Create a product
- Delete a product
- Basic validation and error handling

---

## API Endpoints

| Method | Endpoint                | Description              |
|------|-------------------------|--------------------------|
| GET  | `/api/products`         | List all products        |
| POST | `/api/products`         | Create a new product     |
| DELETE | `/api/products/{id}`  | Delete product by ID     |


## Running Locally

### 1. Start PostgreSQL (Docker)

From the backend project root (or infra folder):

```bash
docker compose up -d
```

PostgreSQL will be available at `localhost:5432`.

---

### 2. Run the Backend (Spring Boot)

From the backend project:

```bash
./gradlew bootRun
```

The API will be available at:

```
http://localhost:8080
```

---

### 3. Run the Frontend (React)

From the frontend project:

```bash
npm install
npm run dev
```

The UI will be available at:

```
http://localhost:5173
```

---

## Project Structure (High Level)

### Frontend
```
src/
  api.ts
  App.tsx
  App.css
  main.tsx
```

### Backend
```
src/main/java/
  com.example.productapp
    product/
      Product.java
      ProductRepository.java
      ProductService.java
      ProductController.java
```

## Author

**Rishit Shah**
