# MedCall Concierge Médica — Landing Page de Produto (Jornada Cirúrgica)

Landing page oficial do produto de gestão da jornada cirúrgica da **MedCall Concierge Médica**.

- **Visualização online (GitHub Pages):** https://igortrabalhador.github.io/Medcall-LP-Produto/
- **Repositório:** https://github.com/igortrabalhador/Medcall-LP-Produto

## Stack

- React 19 + TypeScript + Vite 6
- GSAP + ScrollTrigger (carregamento dinâmico no cliente)
- CSS modular com tokens oficiais MedCall (`src/styles/tokens.css`)

## Como executar localmente

```bash
npm install
npm run dev
```

Para gerar o build de produção em `dist/`:

```bash
npm run build
npm run preview
```

## Onde conectar o webhook do formulário

Edite `src/config/content.ts` e preencha `CLIENT_CONFIG.formWebhookUrl` com o endpoint POST do seu CRM/automação.
