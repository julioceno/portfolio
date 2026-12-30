## Visão geral

O SecureHub é um sistema de gerenciamento de usuários e autenticação distribuído. O projeto separa regras de identidade da entrega de comunicação transacional, utilizando Java, Spring Boot, PostgreSQL e Apache Kafka.

## Funcionalidades

- Cadastro de usuários, autenticação JWT e controle de acesso.
- Ativação de conta por código enviado por e-mail.
- Recuperação de senha com token temporário.
- Envio assíncrono de e-mails transacionais com templates Thymeleaf.
- Correlação de logs, retentativas de consumo e tratamento de falhas de mensageria.

## Arquitetura e decisões técnicas

O sistema é dividido em dois serviços com responsabilidades específicas:

| Serviço | Responsabilidade |
|---|---|
| Auth Service | Identidade, autenticação JWT, usuários, ativação e recuperação de senha |
| Mail Sender | Consumo de eventos Kafka e envio de e-mails via SMTP |

O Auth Service publica mensagens no Kafka, e o Mail Sender consome os eventos de forma assíncrona. A separação reduz o acoplamento entre a operação de identidade e o provedor de comunicação.

### Organização do domínio

A arquitetura adota portas e adaptadores. Casos de uso dependem de interfaces, enquanto persistência, mensageria, hashing e assinatura de tokens possuem implementações na infraestrutura.

O PostgreSQL persiste usuários e tokens, e o Flyway gerencia migrações. Spring Security e BCrypt são utilizados no fluxo de segurança. O serviço de e-mails utiliza Spring Kafka, JavaMailSender e Thymeleaf.

### Falhas e rastreabilidade

O consumidor possui configuração de tópicos de retentativa com Spring Kafka. O projeto também utiliza IDs de correlação nos logs para relacionar operações de autenticação e comunicação.

## API de autenticação

| Método | Endpoint | Finalidade |
|---|---|---|
| GET | `/v1/ping` | Health check |
| POST | `/v1/users` | Cadastro |
| POST | `/v1/users/enable` | Ativação |
| POST | `/v1/users/password/forgot` | Solicitar recuperação |
| POST | `/v1/users/password/reset` | Redefinir senha |
| POST | `/v1/auth` | Login |

## Qualidade e ambiente local

O código contém testes de controladores, serviços de aplicação, adaptadores de segurança, produtor Kafka e consumidor de e-mails. Docker Compose facilita a execução local da infraestrutura.

**Stack:** Java 25, Spring Boot, Spring Security, Spring Data JPA, PostgreSQL, Flyway, Kafka, JWT, BCrypt, Maven, Thymeleaf e Docker Compose.

## Desenvolvimento local

Pré-requisitos: Java 25, Maven, Docker e Docker Compose. Após clonar, subir a infraestrutura e configurar as credenciais SMTP conforme o README original, cada serviço pode ser iniciado separadamente:

```bash
cd auth
./mvnw spring-boot:run
```

```bash
cd mailsender
./mvnw spring-boot:run
```

O README original também documenta as variáveis de ambiente, os endpoints e os exemplos de requisição.
