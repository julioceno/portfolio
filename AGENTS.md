# AGENTS.md — Portfólio de Júlio Nepomuceno

## 1. Produto e princípio central

Reescrever tecnicamente o portfólio aprovado em Next.js/React, preservando a identidade visual e o conteúdo confirmado. Esta é uma migração de tecnologia, não um redesign nem um novo produto.

**Código simples antes de código inteligente.** Busque coesão, clareza e manutenção fácil. Evite AI slop: arquivos gigantes, código duplicado, abstrações prematuras, dependências desnecessárias, estilos improvisados, comentários redundantes e alterações sem validação.

A referência visual é o protótipo aprovado e os materiais autorizados em `reference/` (tipografia e copy) e `public/` (assets reais). Não copie suas camadas antigas de HTML/CSS como implementação final. Não crie specs separadas, RFCs ou documentação burocrática para cada mudança; este arquivo concentra as regras permanentes, e cada tarefa define o escopo atual.

## 2. Limites obrigatórios

- Leia este arquivo e o pedido antes de escrever. Inspecione `git status --short`, a branch ativa, os arquivos e os diffs relevantes. Preserve trabalho do proprietário.
- Não instale, atualize ou remova dependências, execute npx/geradores ou altere lockfiles sem autorização explícita. Uma autorização de bootstrap vale somente para as ferramentas enumeradas naquele pedido. Fora desse escopo, proponha antes de executar.
- Ao definir dependências novas, use as últimas versões **estáveis e mutuamente compatíveis** disponíveis na data da instalação. Verifique registros e documentação oficial, incluindo a versão mínima do Node suportada. Não confunda tags beta, canary, RC ou nightly com estabilidade. Registre as versões efetivamente instaladas e mantenha um único lockfile.
- Não apagar histórico, alterar tags, forçar push, modificar o legado, publicar ou fazer commit/merge/deploy sem pedido explícito. Trabalhe na branch de reestruturação `feature/portfolio-v2`, não na main. Antes da migração, confirme a existência da branch legacy e da tag correspondente no remoto; se não for possível confirmar ou houver alterações não reconhecidas, preserve tudo e informe.
- Não invente informações profissionais, estatísticas, certificados, imagens, marcas, links ou mecanismos de interação. Use os materiais aprovados e os dados fornecidos pelo proprietário.
- Não introduza API própria, backend, banco de dados, autenticação, Redux, Zustand, CMS ou integrações externas sem necessidade demonstrada.
- Não suprima erros via `any`, `as unknown as`, `@ts-ignore`, desabilitação indiscriminada de lint/tipos ou ajustes artificiais nos testes. Não declare pronto sem evidência.

## 3. Stack

Next.js App Router + React + TypeScript em modo strict, com renderização estática como padrão. Tailwind CSS e CSS nativo; Motion quando houver animação que justifique seu uso; Lucide para ícones de interface e arquivos reais para marcas. Utilize conteúdo Markdown/MDX nos detalhes de projetos somente quando a etapa chegar e a dependência necessária estiver aprovada.

Sem runtime Node em produção se o export estático satisfizer os requisitos; não use recursos dependentes de servidor por conveniência. Para imagens estáticas, preotimize assets ou utilize uma estratégia compatível com export estático; não dependa da otimização padrão de imagens que exige servidor.

Nesta fundação, lint, typecheck, build estático e validação visual são obrigatórios. **Não instale nem configure Cypress, Playwright ou outras ferramentas E2E nesta etapa.** Os testes de jornada serão introduzidos posteriormente mediante aprovação. Não crie suítes vazias nem scripts que simulam sucesso.

## 4. Estrutura e responsabilidades

Organize de forma proporcional ao escopo. Crie diretórios e arquivos quando necessários, não apenas para preencher a árvore.

```text
portfolio/
├── AGENTS.md
├── reference/
│   ├── content/                   # Referência de dados aprovados, PT/EN
│   └── design/                    # Valores de tipografia e identidade
├── public/
│   ├── images/
│   ├── icons/
│   ├── certificates/
│   └── resumes/
├── src/
│   ├── app/                       # Rotas Next.js, layout e SEO
│   │   ├── layout.tsx
│   │   ├── page.tsx               # /
│   │   ├── projetos/[slug]/page.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── icon.svg
│   ├── views/
│   │   ├── home/
│   │   │   ├── home-page.tsx
│   │   │   └── sections/
│   │   │       ├── hero/
│   │   │       │   ├── hero.tsx
│   │   │       │   ├── components/
│   │   │       │   └── hooks/
│   │   │       ├── about/
│   │   │       ├── approach/
│   │   │       ├── experience/
│   │   │       ├── stack/
│   │   │       ├── projects/
│   │   │       ├── credentials/
│   │   │       └── contact/
│   │   └── project-details/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button/button.tsx
│   │   │   ├── badge/
│   │   │   ├── accordion/
│   │   │   └── section-heading/
│   │   └── layout/
│   │       ├── header/
│   │       │   ├── header.tsx
│   │       │   ├── components/
│   │       │   │   ├── language-toggle.tsx
│   │       │   │   └── mobile-menu.tsx
│   │       │   └── hooks/use-mobile-menu.ts
│   │       └── footer/footer.tsx
│   ├── content/
│   │   ├── pt-BR.ts
│   │   ├── en.ts
│   │   └── projects/
│   ├── i18n/
│   │   ├── locale-provider.tsx
│   │   ├── use-locale.ts
│   │   └── locale.types.ts
│   ├── hooks/                    # Apenas compartilhados
│   ├── types/                    # Apenas contratos compartilhados
│   ├── lib/seo/
│   ├── utils/                    # Funções puras compartilhadas
│   └── styles/
│       ├── globals.css
│       └── tokens.css
├── next.config.ts
├── tsconfig.json
└── package.json
```

- Dependência principal: `app → views → componentes específicos ou compartilhados`. A camada `app` define rotas, metadata, layout, parâmetros estáticos e a composição mínima. A view compõe seções. Não crie `src/pages`, porque esse nome é reservado ao Pages Router.
- Cada componente reutilizável tem seu próprio diretório e arquivo: Button, Badge, Accordion etc. Uma vez criado o primitivo, utilize-o; não replique estilos e comportamento em cada seção. Elementos específicos de uma seção ficam próximos dela.
- Componentes com lógica de interação relevante têm hooks separados, próximos do dono: `header/hooks/use-mobile-menu.ts`, `approach/hooks/use-architecture-animation.ts`. Hooks utilizados por áreas distintas podem ir para `src/hooks`. Não extraia hooks para retornar strings, props ou calcular valores triviais.
- TSX deve privilegiar apresentação, acessibilidade e composição. Funções puras, cálculo ou transformação de dados ficam em funções TypeScript testáveis. Estado e efeitos ficam no menor escopo adequado. Não crie wrappers que apenas encaminham props sem benefício.
- Componentes não devem depender de uma view, nem conhecer conteúdo profissional fixo; recebem dados e callbacks tipados. Tipos e CSS específicos ficam próximos do componente quando realmente necessários; não force um arquivo de tipos, estilos, index ou teste para cada componente.
- Use componentes pequenos e coesos, non-default e/ou default exports conforme a convenção escolhida, nomes em inglês e arquivos kebab-case estáveis. Evite barrel files generalizados, ciclos e importações cruzadas entre features.
- Não introduza arquitetura de backend (repositórios, serviços, adapters, DTOs) para um site predominantemente visual. Separação de responsabilidades, não cerimônia.

## 5. Internacionalização — uma experiência e uma URL por página

- Há **uma única Home** em `/`. O seletor PT/EN altera o conteúdo imediatamente na mesma página, sem reload, navegação para `/en` ou árvore de componentes duplicada. Isso é uma decisão expressa do proprietário.
- Centralize textos em dicionários TypeScript tipados, um arquivo por idioma no início (`pt-BR.ts`, `en.ts`). Defina um contrato comum e use `satisfies` ou equivalente para garantir chaves e estrutura consistentes. Se o volume crescer, organize por seção sem perder a entrada central do idioma.
- Textos visíveis, labels, mensagens, alt text e rótulos acessíveis devem vir dos dicionários; nomes de tecnologia/marcas invariantes podem ser compartilhados. Conteúdo rico representa partes tipadas e links explícitos, não injete HTML arbitrário.
- A seleção de idioma é a única exceção justificada para estado transversal: provider React pequeno, hook `useLocale` e preferência persistida localmente. A renderização inicial é PT-BR determinística, alinhada com o HTML estático; restaure preferência após a hidratação de forma segura. Atualize `document.documentElement.lang` ao selecionar idioma e use `Intl` para datas e números.
- Preserve Server Components onde o conteúdo não depende do seletor; use Client Components nas regiões necessárias. Não transforme toda a árvore em client apenas por conveniência. Client Components podem ser pré-renderizados; valide o HTML de produção.
- Acrescentar espanhol ou japonês significa adicionar dicionário e locale suportado, não copiar rotas ou componentes. A tradução não deve afetar a lógica.
- SEO: a prioridade inicial é a indexação do português na URL canônica. A tradução inglesa interativa na mesma URL não é uma página indexável separadamente. Não configure `hreflang` para endereços inexistentes, nem prometa SEO independente para o inglês. Se esse requisito surgir, proponha URLs localizadas mantendo a mesma view reutilizada e valide com o proprietário antes de alterar a decisão.

## 6. React, TypeScript e estilos

- Server Components por padrão. `"use client"` somente para estado, efeitos, handlers, browser APIs ou animações justificadas; componha em vez de subir a fronteira client à raiz desnecessariamente.
- Não use `useEffect` para estado derivado, cálculos puros ou sincronização artificial de props. Evite useMemo/useCallback sem benefício demonstrável. Limpe timers, listeners e observers.
- Defina contratos explícitos, TypeScript strict e invariantes de dados. Use tipos precisos; prefira funções diretas a classes/factories para problemas simples.
- CSS/Tailwind: tokens em um ponto único (`tokens.css`), cores semânticas, espaçamento, tipografia e breakpoints coerentes. CSS local para efeitos especiais. Evite valores ad hoc repetidos e excesso de wrappers.
- Preserve o design aprovado: preto base (#000), branco e cinzas no texto, azul #4c9dff em detalhes. Inter e fonte mono de sistema, escala tipográfica documentada em `reference/design/typography.md`. Configure fontes otimizadas; não mude a tipografia por gosto.
- Fotografia hero real e máscara SVG já fornecidas; mantenha composição integrada ao fundo, hero inicialmente estático e foto responsiva, sem sobreposição. Favicon J. Header terminal discreto como a referência.
- Use HTML semântico, links reais, foco visível, contraste adequado e acessibilidade de teclado. Controle `aria-expanded`, labels e estados interativos. Respeite `prefers-reduced-motion`.
- Animações são reforço de hierarquia, não decoração concorrente. CSS para movimentos simples, Motion/SVG/Canvas apenas no que exigir. Não esconda conteúdo importante do HTML inicial ou do usuário que desabilitou JavaScript.

## 7. SEO e desempenho

- Renderize estaticamente a página inicial em português; o HTML de produção deve conter nome, cargos e descrição, não uma div vazia que depende do navegador para montar conteúdo. Não use fetch client-side para copy estática.
- Metadata API do Next com title, description, canonical e Open Graph. Domínio principal `https://julionepomuceno.com.br/`. Favicon, sitemap e robots válidos. Marcação Person/ProfilePage com dados confirmados; não invente métricas nem prometa classificação no Google.
- Rotas de projeto independentes com metadata própria e `generateStaticParams` quando forem implementadas. Links navegáveis e H1 coerente por página.
- Mantenha imagem hero otimizada, com dimensões e prioridade apropriadas; outras imagens e fontes sob demanda. Evite saltos de layout e JavaScript sem uso.
- Verifique HTML gerado e metadados, não apenas dev server. Previews/legado não devem disputar SEO com a versão principal. Só configure abertura para indexação da produção quando o proprietário aprovar publicação.
- Faça auditoria Lighthouse depois que as seções reais estiverem prontas; não maquie pontuação ou sacrifique conteúdo para obter número. Valide acessibilidade, mobile e carregamento com evidência.

## 8. Validação antes de concluir

- Durante a fundação, execute os scripts aprovados de lint, typecheck e build. Não instale ferramentas de testes E2E agora; valide navegação, alternância de idioma, layout e links pela aplicação real. Não afirme que realizou um teste que não realizou.
- Confira 320 px, 390 px, tablet e desktop; ausência de overflow, sobreposição, erros de console, hydration mismatch e assets quebrados. Verifique o HTML gerado em português e a tradução após alternância.
- Revise o próprio diff: nomes, coesão, duplicação, client boundaries, dependências, arquivos temporários e alterações fora do escopo. Não mude o design para mascarar um problema técnico.
- Em etapas futuras, quando o proprietário aprovar ferramentas de testes, adicione testes unitários para lógica e E2E para jornadas reais, e configure verificações obrigatórias na CI.

## 9. Fluxo de entrega

1. Entenda a tarefa e leia as regras e a referência relevante.
2. Confirme a branch e as alterações existentes; planeje uma fatia pequena, sem governança extra.
3. Implemente a solução mínima completa, sem antecipar funcionalidades futuras.
4. Valide a experiência real e os scripts aplicáveis; corrija problemas antes de finalizar.
5. Informe, de forma curta: o que mudou, arquivos principais, comandos executados e resultados, limitações e decisões restantes.

O trabalho termina quando o recorte aprovado está completo, o design foi respeitado, o código está legível, os checks aplicáveis passaram e não houve mudanças fora da autorização. Não publique nada automaticamente.
