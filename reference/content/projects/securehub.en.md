## Overview

SecureHub is a distributed user management and authentication system. It separates identity rules from transactional communication delivery using Java, Spring Boot, PostgreSQL and Apache Kafka.

## Features

- User registration, JWT authentication and access control.
- Account activation through emailed codes.
- Password recovery using temporary tokens.
- Asynchronous transactional emails using Thymeleaf templates.
- Log correlation, consumer retries and messaging failure handling.

## Architecture and engineering decisions

The system is divided into two services with distinct responsibilities:

| Service | Responsibility |
|---|---|
| Auth Service | Identity, JWT authentication, users, activation and password recovery |
| Mail Sender | Kafka event consumption and SMTP email delivery |

Auth Service publishes messages to Kafka, and Mail Sender consumes them asynchronously. The separation reduces coupling between identity operations and the communication provider.

### Domain organization

The architecture adopts ports and adapters. Use cases depend on interfaces, while persistence, messaging, hashing and token signing have infrastructure implementations.

PostgreSQL persists users and tokens, and Flyway manages migrations. Spring Security and BCrypt support authentication. The email service uses Spring Kafka, JavaMailSender and Thymeleaf.

### Failures and traceability

The consumer configures retry topics with Spring Kafka. The project also uses correlation IDs in logs to connect authentication and communication operations.

## Authentication API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/v1/ping` | Health check |
| POST | `/v1/users` | Registration |
| POST | `/v1/users/enable` | Activation |
| POST | `/v1/users/password/forgot` | Request recovery |
| POST | `/v1/users/password/reset` | Reset password |
| POST | `/v1/auth` | Login |

## Quality and local environment

The code includes tests for controllers, application services, security adapters, Kafka producer and email consumer. Docker Compose simplifies local infrastructure setup.

**Stack:** Java 25, Spring Boot, Spring Security, Spring Data JPA, PostgreSQL, Flyway, Kafka, JWT, BCrypt, Maven, Thymeleaf and Docker Compose.

## Local development

Requirements: Java 25, Maven, Docker and Docker Compose. After cloning, starting the infrastructure and configuring SMTP credentials according to the original README, start each service separately:

```bash
cd auth
./mvnw spring-boot:run
```

```bash
cd mailsender
./mvnw spring-boot:run
```

The original README also documents environment variables, endpoints and request examples.
