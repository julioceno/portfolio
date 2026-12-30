## Visão geral

O Forge é um aplicativo de musculação instalável, gratuito e sem cadastro. Ele nasceu para reunir planejamento dos treinos, registro de séries e acompanhamento da evolução em uma experiência mobile.

A aplicação funciona sem conexão após o primeiro acesso online. Os dados ficam com o usuário, sem depender de um servidor para iniciar ou concluir um treino.

## Funcionalidades

- Criação de exercícios, organização por grupo muscular e equipamento e montagem de fichas personalizadas.
- Registro de séries, cargas e repetições durante o treino, com cronômetros de sessão e descanso.
- Treino livre, retomada de sessões interrompidas e lançamento manual de exercícios realizados.
- Histórico de treinos, recordes pessoais, evolução de carga e volume, frequência e controle de peso corporal.
- Backup e restauração dos dados em JSON, com validação antes de substituir os registros locais.

## Arquitetura e decisões técnicas

O Forge foi desenvolvido como uma **Progressive Web App (PWA) local-first**. React e TypeScript estruturam a interface; Vite e Vite PWA geram os artefatos de produção, o manifesto e o service worker.

A camada de armazenamento usa IndexedDB com migrações versionadas. O service worker mantém os recursos da aplicação disponíveis offline.

### Histórico independente das fichas

O treino realizado é preservado como um snapshot. Alterar ou excluir uma ficha não altera sessões registradas anteriormente. Cronômetros são recalculados a partir de horários de início e fim durante a retomada.

### Integridade dos dados

O backup permite transportar o histórico entre instalações. A restauração valida o arquivo, apresenta uma prévia e realiza a substituição dos dados em uma única transação.

## Organização do código

| Módulo | Responsabilidade |
|---|---|
| `src/app/` | Inicialização, rotas, shell e splash |
| `src/features/` | Jornadas de treino, fichas, exercícios e evolução |
| `src/storage/` | IndexedDB, migrações e backup |
| `src/design-system/` | Componentes reutilizáveis |
| `cypress/` | Testes E2E e cenários offline |

## Qualidade e entrega

O repositório reúne documentação de produto, arquitetura, design system e testes. A pipeline do GitHub Actions executa lint, verificação de tipos, build e testes E2E com Cypress. Existem também cenários sobre o build de produção para validar o comportamento offline, onboarding e backup.

**Stack:** React, TypeScript, Vite, Tailwind CSS, React Router, IndexedDB, Vite PWA, Lottie, Cypress e GitHub Actions.

## Desenvolvimento local

Pré-requisitos: Node.js 24 e Yarn Classic 1.22.22.

```bash
git clone https://github.com/julioceno/forge.git
cd forge
yarn install --frozen-lockfile
yarn dev
```

A aplicação oferece as rotas `/` (landing), `/app` (treino) e `/design-system` (catálogo de componentes). Consulte o README original para os comandos completos de testes e a instalação em cada plataforma.
