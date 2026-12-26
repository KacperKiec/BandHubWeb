# BandHub

**BandHub** is a web platform designed to connect musicians, help bands collaborate, and simplify the organization of musical projects.

The platform brings together social features and tools for discovering musicians, managing music-related activities, organizing events, and communicating with other members of the music community.

## Features

- **User Profiles** – Create profiles and present your musical interests and experience.
- **Musician & Band Discovery** – Connect with other musicians and discover potential collaborators.
- **Music Community** – Explore music-related content and connect with other users.
- **Events & Venues** – Browse and manage musical events and performance venues.
- **Real-time Chat** – Communicate with other users through an integrated messaging system.
- **Notifications** – Receive updates about relevant activity on the platform.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | Angular 18, TypeScript |
| Backend | Java 21, Spring Boot 3 |
| Microservices | Spring Cloud, Netflix Eureka |
| API Gateway | Spring Cloud Gateway |
| Authentication | Spring Security, OAuth2, JWT |
| Messaging | RabbitMQ |
| Databases | PostgreSQL, MongoDB |
| Containerization | Docker, Docker Compose |

## Architecture

BandHub follows a **microservices architecture**, with services separated by business responsibility. The API Gateway provides a single entry point for client requests, while RabbitMQ enables asynchronous communication between services.

![BandHub microservices architecture](docs/architecture.webp)

### Microservices

| Service | Responsibility |
|---|---|
| `auth-service` | Authentication and authorization |
| `user-service` | User accounts and profiles |
| `chat-service` | Real-time messaging |
| `event-service` | Event management |
| `music-service` | Music-related functionality |
| `venue-service` | Venue management |
| `image-service` | Image management |
| `notification-service` | Notifications |
| `gateway` | API entry point and request routing |
| `eureka-server` | Service discovery |

The services communicate through REST APIs and asynchronous messaging using RabbitMQ. Data is stored in separate databases according to the needs of individual services, with PostgreSQL and MongoDB used in the system.

## Getting Started

The project can be run locally using Docker Compose.

**Prerequisites:**
- Docker
- Docker Compose

Clone the repository:

```bash
git clone https://github.com/KacperKiec/BandHubWeb.git
cd BandHubWeb
```

Build and start the application:

```bash
docker compose up --build
```

### Local Services

| Service | URL |
|---|---|
| Frontend | http://localhost:4202 |
| API Gateway | http://localhost:9000 |
| Eureka Dashboard | http://localhost:8761 |
| RabbitMQ Management | http://localhost:15672 |

*The default credentials configured in Docker Compose and OAuth2 client secrets are intended for local development only.*
