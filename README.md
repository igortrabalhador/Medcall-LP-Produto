# MedCall Concierge Médica — Landing Page de Produto (Jornada Cirúrgica)

Landing page oficial do produto de gestão da jornada cirúrgica da **MedCall Concierge Médica**, construída sobre o Design System oficial da marca (`SF Pro Display`, paleta dark petroleum + esmeralda/lima, alternância editorial dark/light e acessibilidade WCAG AA).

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

## Onde conectar mídias reais e webhook do formulário

Edite `src/config/content.ts`:

- `CLIENT_CONFIG.heroVideoSrc`: URL do vídeo de depoimento do médico no topo (45 a 60 s, com legenda).
- `CLIENT_CONFIG.heroVideoDoctor`: nome, especialidade e CRM exibidos na capa do vídeo.
- `CLIENT_CONFIG.formWebhookUrl`: endpoint POST para envio dos leads do formulário de diagnóstico (Topo e Chamada Final).
- `TESTIMONIAL_SLOTS`: substitua os 3 slots (`Médico 1`, `Médico 2`, `Médico 3`) pelos vídeos ou frases aprovadas com CRM.
