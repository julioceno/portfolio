# Portfólio de Júlio Nepomuceno

A v2 usa Next.js App Router com renderização por requisição para a Home, que lê o idioma de um cookie. Os textos e elementos visuais de referência estão em `reference/`.

```sh
yarn install --frozen-lockfile
yarn dev
```

O servidor de desenvolvimento usa `http://localhost:3000` por padrão.

```sh
yarn lint
yarn typecheck
yarn build
```

Após o build, rode `yarn next start` para validar a execução em produção.
