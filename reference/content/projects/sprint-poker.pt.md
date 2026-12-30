## Visão geral

O Sprint Poker é uma aplicação full stack de estimativa colaborativa para equipes ágeis. O objetivo é sincronizar uma sessão de Planning Poker sem atualização manual da página, mantendo todos os participantes alinhados durante cada rodada.

O sistema permite criar uma sala, compartilhar o link, cadastrar tarefas, votar simultaneamente e revelar um resultado consolidado com média, grupos de votos e estimativa sugerida baseada na sequência de Fibonacci.

## Funcionalidades

- Criação e compartilhamento de salas, com participantes e observadores.
- Votação em tempo real, remoção de votos, revelação de resultados e reinício de rodadas.
- Cadastro, edição, seleção e exclusão de tarefas, além de exportação CSV.
- Persistência local do identificador do participante e feedback visual de eventos.

## Arquitetura e decisões técnicas

Duas aplicações independentes compõem o projeto:

- **Backend:** Java e Spring Boot, responsável pelo domínio, estado canônico da sala, regras de votação e broker STOMP.
- **Frontend:** Angular, com componentes standalone, signals, serviços e estado local de tela.

A comunicação separa a carga inicial da atualização contínua. REST é utilizado na criação de salas, entrada de participantes e recuperação do estado inicial. STOMP sobre WebSocket distribui os eventos das rodadas por sala.

| Canal | Responsabilidade |
|---|---|
| REST | Criação, ingresso e consulta de salas |
| WebSocket / STOMP | Votação, tarefas, entrada e saída de participantes |
| `/topic/planning/{roomId}` | Distribuição de eventos por sala |

### Estado e ciclo de vida das salas

O repositório de salas utiliza um `ConcurrentHashMap` em memória. Foi uma escolha para reduzir a complexidade do projeto e focar a colaboração em tempo real. O trade-off é que as sessões não sobrevivem ao reinício do servidor.

Ao sair o último participante, a sala recebe um prazo de expiração de 10 minutos. Se alguém retornar nesse intervalo, a expiração é cancelada; caso contrário, um scheduler remove a sala.

## Observabilidade e qualidade

Os fluxos HTTP e STOMP usam correlation ID para relacionar eventos e logs. Handlers de exceção separados tratam os erros de cada canal. O frontend e backend possuem Dockerfiles e pipelines separados no GitHub Actions; o backend executa o build Gradle, e ambos publicam imagens conforme os workflows configurados.

**Stack:** Java 25, Spring Boot 4, Angular 21, TypeScript, WebSocket, STOMP, Tailwind CSS, Gradle, Docker e GitHub Actions.

## Desenvolvimento local

Backend:

```bash
cd backend
./gradlew bootRun
```

Frontend, em outro terminal:

```bash
cd frontend
npm install
npm start
```

A interface roda por padrão em `http://localhost:4200`, com API em `http://localhost:8080`. O README original detalha execução via Docker, contratos REST e STOMP e todos os eventos de colaboração.
