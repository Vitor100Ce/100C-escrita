# 100C — Blog & Obras Literárias (React + Vite)

Projeto front-end moderno em **React + Vite**, 100% estático (sem backend), dividido em duas seções principais:

1. **Início (`/`)**: Blog de notícias, cronogramas, avisos e bastidores de escrita, além de um destaque rápido das obras publicadas.
2. **Obras (`/obras`)**: Biblioteca com múltiplos livros/títulos, onde cada obra possui sua própria página, capa, sinopse, índice de capítulos e progresso de leitura salvo separadamente no navegador.

## Estrutura de conteúdo (`src/content/`)

```text
src/content/
├── posts/                          # Notícias e artigos da página inicial
│   └── 2026-12-17-bem-vindo.md
└── works/                          # Uma pasta para cada obra
    ├── cronicas-de-um-novo-horizonte/
    │   ├── obra.md                 # Metadados + sinopse da obra
    │   └── chapters/               # Capítulos da obra
    │       ├── 01-o-relogio-parado.md
    │       └── ...
    └── cartas-do-observatorio/
        ├── obra.md
        └── chapters/
            └── 01-sinal-na-neblina.md
```

## Como adicionar uma nova notícia (Home)

Crie um arquivo `.md` em `src/content/posts/`:

```markdown
---
title: Título da notícia
date: 2026-12-20
category: Novidades
tags: Novidades, Lançamento
summary: Resumo exibido no card da Home.
featured: true
relatedWork: cronicas-de-um-novo-horizonte
---

Conteúdo da publicação em Markdown...
```

## Como adicionar uma nova obra e capítulos

1. Crie a pasta `src/content/works/slug-da-nova-obra/`.
2. Dentro dela, crie `obra.md`:

```markdown
---
title: Título da Obra
subtitle: Subtítulo curto da obra
author: Seu Nome
status: Em publicação
schedule: Novos capítulos toda semana
genre: Fantasia, Mistério
year: 2026
monogram: TO
coverColor: '#3b4f44'
featured: true
order: 3
---

Sinopse completa da obra...
```

3. Crie a pasta `src/content/works/slug-da-nova-obra/chapters/` e adicione os capítulos em `.md`:

```markdown
---
number: 1
title: Nome do Capítulo
part: Ato I — Início
date: 2026-12-20
summary: Breve resumo do capítulo.
---

Texto do capítulo em Markdown...
```

## Como rodar e gerar build

```bash
npm install
npm run dev
npm run build
```

## Deploy no GitHub Pages

O projeto já inclui o workflow `.github/workflows/deploy.yml` e gera `dist/404.html` automaticamente no build para que rotas diretas e atualizações de página (`F5`) funcionem sem erro 404.

1. Suba o projeto para um repositório **público** no GitHub (branch `main`; repositórios privados exigem plano pago do GitHub para usar Pages).
2. Antes de rodar o workflow, no repositório acesse **Settings → Pages** e em **Build and deployment → Source** selecione **GitHub Actions**.
3. A cada push na `main` (ou clicando em **Run workflow** na aba **Actions**), o site será compilado e publicado automaticamente com o `base` correto do repositório.

## Estatísticas de acesso (GoatCounter)

1. Crie uma conta gratuita em [goatcounter.com](https://www.goatcounter.com/) e escolha o código do seu site (ex.: `meu-blog` para `meu-blog.goatcounter.com`).
2. Informe esse código de uma das duas formas:
   - Direto em `src/config/site.js` no campo `goatcounterCode: 'meu-blog'`, **ou**
   - No GitHub em **Settings → Secrets and variables → Actions → Variables**, criando a variável `VITE_GOATCOUNTER_CODE` com o valor `meu-blog`.

