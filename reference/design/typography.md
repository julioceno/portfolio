# Referência tipográfica e visual — portfólio aprovado

Extraída dos estilos do protótipo aprovado. Estes valores são referência para a fundação, não uma instrução para copiar os CSS antigos ou recriar o layout já nesta etapa.

## Famílias

- Principal: `Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
- Monoespaçada: `ui-monospace, SFMono-Regular, Consolas, monospace` (caminho do terminal, rótulos e códigos).
- A versão existente declara Inter, mas não possui arquivo de fonte embutido. O carregamento efetivo pode recair na fonte do sistema. No Next, configure Inter variável via `next/font` (ou fonte local oficial aprovada), com fallback de sistema e sem fontes desnecessárias. Compare a aparência com o protótipo no mesmo dispositivo; não prometa pixel parity sem validação.

## Escala aprovada

| Estilo | Tamanho (desktop / conforme breakpoint) | Peso | Line-height | Tracking |
| --- | --- | --- | --- | --- |
| Nome hero | clamp(64px, 7.1vw, 104px) | 700 | .94 | -.083em |
| Nome hero mobile | clamp(44px, 12.5vw, 68px); <390px clamp(41px, 12.1vw, 47px) | 700 | .99 | -.075em |
| Títulos principais de capítulo | clamp(36px, 4.6vw, 62px) | 620 | 1.02 | -.065em |
| Títulos de seção | clamp(30px, 3.3vw, 48px) | 620 | 1.2 | -.062em |
| Título profissional hero | 18–21px desktop; 12–17px mobile, ou empilhado até 365px | 500 | 1.3 no empilhado | -.035em |
| Descrição hero | 17px desktop / 16px mobile | 400 | 1.75 / 1.6 | normal |
| Corpo | 16px | 400 | 1.6 | normal |
| Empresa / experiência | 21px | 620 | 1.2 | -.045em |
| Metadados | 12–14px | 400–500 | 1.45 | normal |
| Caminho do terminal | 17px desktop / 15px mobile, mono | 550 | 1.2 | -.055em |
| Rótulo | 12px, mono | 400 | normal | .035em |

## Tokens de cor

O preto é a base. Azul apenas em links, detalhes, foco e estados; não use azul como fundo dominante.

- Fundo: `#000000`
- Texto: `#f5f5f3` (títulos em branco)
- Texto secundário: `#b5b5b8`
- Texto discreto: `#929296`
- Accent: `#4c9dff`
- Borda: `#232326`
- Painel: `#080809`

## Fotografia hero

`public/images/hero-portrait.jpeg` é o JPEG autêntico usado no protótipo (1152 × 1536); `public/images/hero-portrait-mask.svg` é a máscara de recorte real (mesmo viewBox). Aplique-a em CSS com `mask-image`, `mask-size: 100% 100%`, `mask-repeat: no-repeat`, e equivalentes WebKit quando necessário. A versão aprovada utiliza `object-fit: contain`, proporção 3:4, filtro `saturate(.80) contrast(1.09) brightness(.94)` e fade nas bordas. Não altere a foto ou seu recorte sem aprovação. A implementação do hero é tarefa posterior.

O favicon original em SVG também está incluído. Não recrie marcas nem elementos de identidade via IA.

## Composição de referência da primeira tela

- Abertura estática de altura aproximada de uma viewport em desktop, min-height de 650px; sem animação de entrada do retrato ou texto.
- Conteúdo esquerdo com largura útil de até 1142px, respiro lateral de 54px em telas largas, descrição de até 460px. A fotografia ocupa até 51,2vw / 685px à direita, com fade escuro à esquerda e inferior.
- Em mobile, empilhar texto e mídia, foto centralizada de até 93% / 480px; mídia com altura fluida (300–470px), sem sobrepor texto. A composição deve crescer naturalmente se o conteúdo traduzido exigir.
- No hero atual o nome quebra em duas linhas, Júlio / Nepomuceno.; ponto azul. O título profissional permanece em uma linha onde couber; abaixo de ~365px, empilhar de maneira consistente.
- Header leve com caminho terminal, navegação centralizada, ícones sociais e PT / EN. Não transferir o CSS de rodadas antigas com regras contraditórias.
