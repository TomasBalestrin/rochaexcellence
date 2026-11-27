# Rocha Excellence: site institucional

Site estático (HTML + CSS + JS, sem dependências de build).

## Arquivos

```
site/
├── index.html      página única
├── styles.css      estilos
├── main.js         menu, scroll reveal, FAQ
├── favicon.svg     ícone da aba
└── img/            imagens otimizadas + logo
```

## ⚠️ Antes de publicar: substituir os dados provisórios

O número de WhatsApp é **um placeholder**. Troque `5524999999999` pelo número real
(formato: 55 + DDD + número, só dígitos) em `index.html` e no JSON-LD:

```bash
# na pasta site/
sed -i '' 's/5524999999999/55SEUNUMERO/g' index.html
```

Confira também:

| Item | Onde | Situação |
|---|---|---|
| WhatsApp | `index.html` (4 ocorrências + JSON-LD) | ⚠️ placeholder |
| Instagram `@draericadarochabastos` | `index.html` (2 links) | verificar |
| Horário de atendimento | seção `#contato` | ⚠️ confirmar com a clínica |
| Domínio (`rochaexcellence.com.br`) | `<link rel="canonical">` e JSON-LD | ajustar ao domínio real |
| E-mail de contato | não incluído | adicionar se houver |

Endereço e CRO já estão corretos:
Rua Sebastião Dias dos Santos, 10 - Vila Maria, Barra Mansa, RJ, 27313-530 · CRO 27010/RJ

## Imagens

As fotos de casos foram normalizadas para 1200×1200 (letterbox sobre fundo escuro),
preservando a marca d'água "Drª Érica da Rocha CRO 27010/RJ" quando já presente.
Para adicionar um caso novo, gere a imagem no mesmo formato e duplique um bloco
`<article class="case">` em `index.html`.

Modificadores disponíveis em `.case__media`:

- `case__media--labeled`, a foto já traz "Antes/Depois" impresso (oculta os chips do site)
- `case__media--stack`, antes/depois empilhado na vertical (chips em coluna)

## Identidade visual

Tema claro, com as cores extraídas de `logo.png`:

| Cor | Hex | Uso |
|---|---|---|
| Vinho | `#511d2b` | botões, selo, títulos, cor-base da marca |
| Dourado | `#c3a649` | detalhes, filetes, destaques em itálico |
| Fundo | `#fcfbfb` | papel, com leve subtom vinho |
| Seção alternada | `#f7f4f5` | alterna com o fundo |
| Cards | `#ffffff` | branco puro |
| Título | `#36141d` | contraste 15.9:1 |
| Corpo | `#603943` | contraste 9.4:1 |
| Secundário | `#89626c` | contraste 5.0:1 |

Definidas como variáveis CSS no topo de `styles.css`: alterar ali muda o site inteiro.
Todos os contrastes passam no WCAG AA.

### Arquivos da logo

| Arquivo | Uso |
|---|---|
| `img/logo.png` + `@2x` | em uso (cores originais, fundo transparente) |
| `img/logo-dark.png` + `@2x` | variante com vinho clareado, para fundo escuro |

As imagens dos casos têm letterbox em `#f7f4f5` para combinar com o fundo claro.
Se um dia o tema voltar a ser escuro, é preciso regerá-las com o fundo correspondente.

## Carrossel de resultados

Os 12 casos ficam num carrossel (3 por vez no desktop, 2 em tablet, 1 no celular),
com setas, pontos, arraste e setas do teclado. Implementado com scroll-snap nativo,
sem biblioteca. Para adicionar um caso, basta inserir outro `<article class="case">`
dentro de `<div class="gallery">`, os pontos se recalculam sozinhos.

## Formato das imagens

Todas as imagens têm versão WebP, servida via `<picture>` com fallback JPEG/PNG
para navegadores antigos. O navegador escolhe sozinho.

| | JPEG/PNG | WebP | economia |
|---|---|---|---|
| Total | 3005 KB | 1398 KB | 53% |

Ao trocar uma imagem, gere os dois formatos e mantenha o mesmo nome base.
As WebP dos casos foram geradas dos originais (não dos JPEG), para evitar
perda de qualidade acumulada.

## Deploy na Vercel

O `vercel.json` na raiz aponta `outputDirectory` para `site/`, então basta
importar o repositório na Vercel: não há build, framework preset é "Other"
e nenhum comando precisa ser configurado.

O arquivo também define cache de um ano para imagens e assets estáticos,
além de cabeçalhos básicos de segurança.

## Conformidade (CFO)

A galeria traz aviso de autorização de uso e de variação de resultados, conforme o
Código de Ética Odontológica. Não há promessa de resultado nem preços divulgados.
Confirme com a responsável técnica se as autorizações de imagem das pacientes estão
assinadas e arquivadas antes de publicar.

## Publicar

Qualquer hospedagem estática serve (Netlify, Vercel, GitHub Pages, Hostinger):
basta enviar o conteúdo da pasta `site/`.

Teste local:

```bash
cd site && python3 -m http.server 8000
# abra http://localhost:8000
```
