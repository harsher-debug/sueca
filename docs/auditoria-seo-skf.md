# Auditoria de SEO da landing page Sueca e SKF

30/11/2026 · URL oficial: `https://sueca.com.br/skf` · Base pública auditada: commit `2442f69`. As melhorias descritas abaixo estão na cópia local para revisão.

## Diagnóstico e correções

| Área | Situação encontrada | Alteração implementada |
| --- | --- | --- |
| Metadados | Title e descrição diferentes dos solicitados, Open Graph com texto distinto e Twitter Card com apenas o tipo | Title e description solicitados, `pt-BR`, canonical absoluto, `index,follow,max-image-preview:large`, Open Graph e Twitter Cards alinhados. Prévia social JPEG de 1200 × 630 reaproveita a fotografia institucional da LP. |
| Canonicalização | HTTPS funcionava e as variantes com barra e `index.html` já redirecionavam. HTTP ainda servia a mesma página com status 200 | Redirecionamento 308 para HTTPS restrito ao escopo da LP, preservando toda a query. Os aliases da página continuam normalizados e o sitemap continua apontando para o canonical. |
| Conteúdo | H1 com slogan genérico, CTAs de contato pouco específicos e poucas informações comerciais no texto de abertura | Um H1 explícito sobre distribuição autorizada SKF. Texto visível com parceria desde 1998, estoque próprio, atendimento nacional e suporte técnico. A LP enfatiza seleção, fornecimento, manutenção e orçamento, complementando o catálogo institucional. |
| SEO local | O HTML inicial já identificava as cidades nos controles do mapa, mas só trazia o endereço e telefone da matriz. As outras fichas dependiam do JavaScript | Matriz e quatro filiais identificadas por cidade e UF no rodapé. A lista expansível fornece endereços e telefones no HTML, com links `tel:` e acesso sem JavaScript. O seletor e a geolocalização continuam disponíveis. |
| Dados estruturados | Ausência de JSON-LD na LP | Grafo com `WebPage`, `Organization`, `Service` e cinco `LocalBusiness`. Cada unidade usa os dados da ficha existente e tem uma âncora no diretório. A organização referencia o domínio institucional, que na página inicial publica um `WebSite` sem ID de organização. Os dados comerciais vêm da página e das informações fornecidas pela Sueca. |
| Imagens e LCP | Mesmo rolamento grande em todos os tamanhos de tela, imagem do aplicativo em WebP sem perdas com 1,31 MB e entrada do hero partindo de opacidade zero | `srcset` dimensionado pelos breakpoints, hero com prioridade alta e sem lazy loading, fundo mais leve no celular, aplicativo com variantes WebP. O título e a imagem ficam visíveis desde o início da animação. |
| CLS, INP e acessibilidade | As imagens principais já tinham dimensões intrínsecas. O mapa interativo do rodapé era inicializado no carregamento da página | Dimensões e proporções reservadas, inclusive nas novas variantes. Busca e processamento do SVG interativo quando o mapa se aproxima da área visível. ALT revisado, descrição vazia para artes decorativas, foco e opção de movimento reduzido preservados. O CTA de orçamento pode quebrar linha no celular. |
| Conversão e atribuição | Formulário e WhatsApp já funcionavam, mas o texto principal pedia orientação genérica | CTAs de orçamento, orientação sobre os dados necessários e mensagem de orçamento pré-preenchida para a filial selecionada. Fallback do WhatsApp da matriz sem JavaScript. UTMs permanecem no fluxo e IDs de anúncios permanecem na URL durante redirecionamentos e navegação interna. |

As dimensões e os pesos abaixo são de arquivos, em KB decimais. A escolha da variante depende da largura e da densidade de pixels. As medições de laboratório estão na seção de validação.

| Recurso | Antes | Depois |
| --- | ---: | ---: |
| Rolamento do hero | 194 KB | 31 KB a 80 KB nas três novas variantes. O original de 194 KB segue disponível para alta densidade. |
| Fundo do hero em celulares | 261 KB | 59 KB, redução de 78% |
| Fotografia do aplicativo | 1.309 KB | 236 KB em tamanho integral, redução de 82%, ou 98 KB na variante menor |
| Fundo da seção Service | 162 KB | 54 KB, redução de 67% |

## URLs e observações em produção

| URL ou superfície | Resultado da auditoria pública | Estado da correção |
| --- | --- | --- |
| `/skf` e `/skf` com UTMs e IDs de anúncios | 200 e canonical `https://sueca.com.br/skf` | Preservado |
| `/skf/` e `/skf/index.html` | 308 para `/skf`, mantendo parâmetros | Preservado e revalidado no Worker local |
| `http://sueca.com.br/skf` | 200 sobre HTTP | O novo 308 foi validado por teste. Falta medição em produção após eventual publicação. |
| `https://www.sueca.com.br/skf` e `/skf/` no `www` | 404 na versão sem barra. A versão com barra responde 301 para ela. | Rota `www.sueca.com.br/skf*` preparada localmente. O Worker responde 308 para a origem canônica dentro do escopo da landing e preserva a query. Validação pública após publicação. |
| `https://sueca.vercel.app/` e `/skf` | A raiz serve outra página e `/skf` retorna 404. Nenhuma cópia da LP foi identificada nesse host testado. | Confirmar com o inventário dos projetos se houve outros aliases na Vercel. |
| `https://sueca.aprovabox.com.br/skf` | 404 | Nenhuma cópia da LP nesse caminho. |
| `workers.dev` e previews | A consulta autenticada confirmou que `sueca-skf` e o Worker legado `sueca` estão com subdomínio e previews desativados. A raiz e `/skf` responderam 404 nos dois endereços públicos `workers.dev`. | Nenhuma cópia ativa nesses dois endereços. |
| `/skf/sitemap.xml` | 200, contém apenas a URL oficial | Arquivo preservado byte a byte |
| `robots.txt` institucional | A raiz redireciona para o `www`, cujo `robots.txt` permite `/skf` para agentes gerais. A LP tem sitemap próprio. | Nenhuma alteração no robots.txt ou no sitemap institucional. |

Em rastreamento, o HTML publicado contém o beacon do Cloudflare Web Analytics. O HTML e o JavaScript auditados não contêm tags de Google Analytics, Google Ads, GTM ou Meta Pixel. Configurações fora do código, como regras de injeção, objetivos de anúncios e atribuição de conversões nas plataformas, não puderam ser verificadas. Nenhuma tag ou evento foi acrescentado.

## Arquivos modificados

- `index.html`: metadados, texto, CTAs, diretório de filiais, JSON-LD e seleção de imagens.
- `styles.css`: quebra de linha do título, diretório no estilo do rodapé e ajustes de imagem e CTA no celular.
- `script.js`: visibilidade inicial do hero, carregamento do mapa e mensagem de orçamento.
- `worker/index.mjs` e `wrangler.jsonc`: canonicalização de HTTP e `www` na LP e rota do `www` restrita ao prefixo `/skf`. O Worker trata caminhos semelhantes fora da LP como requisições da origem.
- `tests/worker-routing.test.mjs`: redirecionamento de aliases e recursos em HTTP e `www`, preservação de UTM, `gclid` e `fbclid` e tratamento dos caminhos institucionais nos dois hosts.
- `AGENTS.md`: documentação do escopo da rota adicional, para preservar o tratamento do site institucional.
- `scripts/optimize-assets.py` e `assets/optimized/`: geração reproduzível das variantes via `python scripts/optimize-assets.py --seo-variants`. Oito novos arquivos para hero, aplicativo, Service e compartilhamento. Os originais seguem no repositório.
- `docs/auditoria-seo-skf.md`: este relatório.

## Validação e pendências

- 18 testes Node passaram, cobrindo navegação com parâmetros, roteamento, seleção de filial, permissões de localização e animações. `git diff --check` sem erros.
- Auditoria da instalação pública confirmou HTTP 200 para 38 recursos referenciados. A instalação local, executada com Wrangler 4.168.0, respondeu 200 para os 44 recursos referenciados após as mudanças, incluindo variantes e imagem social. `HEAD`, sitemap XML, respostas 404 com `noindex`, aliases com query, canonical e âncoras foram conferidos.
- O JSON-LD foi analisado como JSON e confrontado com as cinco fichas e telefones no HTML. Um teste de execução do formulário, sem abrir WhatsApp, confirmou o número da filial selecionada, a mensagem de orçamento e as UTMs. A integração de anúncios nas plataformas não foi medida.
- Na execução final do Lighthouse 13.6.0, o Worker local serviu o HTML atualizado em emulação móvel de 412 × 823. Desempenho 95/100, acessibilidade 100/100, LCP 2,91 s, CLS 0 e TBT 17 ms. A captura do hero foi inspecionada. O fundo passou nas três verificações de descoberta e prioridade. Os testes automáticos de nome acessível e tamanho do alvo passaram após os ajustes dos links e dos marcadores no mapa de filiais.
- Os resultados do Lighthouse são de laboratório. O LCP dessa execução ficou acima da referência de 2,5 s para experiência boa. TBT é um diagnóstico de bloqueio no carregamento. A medição de INP com tráfego real segue pendente porque a consulta pública ao PageSpeed Insights retornou 429.
- A simulação `wrangler deploy --dry-run` validou a configuração e leu os 98 arquivos do pacote. Requisições ao Worker local com o host `www` confirmaram os 308 e a preservação de UTM, `gclid` e `fbclid`. A rota adicional ainda depende da publicação autorizada.
- Após autorização e publicação, confirmar o redirecionamento do `www` no domínio, validar a URL no [Rich Results Test](https://search.google.com/test/rich-results), conferir o canonical selecionado e o sitemap da LP no Search Console e acompanhar LCP, CLS, INP e solicitações de orçamento.
- Nenhum commit, push ou deploy foi realizado nesta auditoria.

Referências técnicas: [canonicalização do Google](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [dados de negócios locais do Google](https://developers.google.com/search/docs/appearance/structured-data/local-business) e [rotas do Cloudflare Workers](https://developers.cloudflare.com/workers/configuration/routing/routes/).
