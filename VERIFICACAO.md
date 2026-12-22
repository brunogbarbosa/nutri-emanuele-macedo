# Verificação

- `npm ci`, `npm run build` e `npm run typecheck` executados localmente sem erros antes da entrega.
- Prints do hero em desktop (1440×900) e mobile (390×844) gerados e inspecionados visualmente (nav sem sombra/faixa escura no topo, rosto livre, CTA visível).
- A suíte completa de interface (Chromium, axe, capturas responsivas) roda no GitHub Actions via `.github/workflows/verify.yml`, com `scripts/verify-site.cjs` já adaptado aos dados da Emanuele Macedo (foto do hero, WhatsApp wa.me/5592991523686, Instagram @nutriemanuelemacedo e âncora `#emanuele`).
- WhatsApp, modalidades, cidade, CRN-7 20396 e posicionamento confirmados na bio e nas legendas do Instagram; endereço e valores não afirmados por não estarem confirmados nas fontes públicas.
