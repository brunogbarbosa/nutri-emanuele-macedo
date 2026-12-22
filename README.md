# Emanuele Macedo | Nutricionista em Manaus — dieta que cabe na rotina, sem culpa

Site editorial de Emanuele Macedo (@nutriemanuelemacedo), desenvolvido em Next.js (App Router), React e TypeScript a partir do template Editorial Oliva Premium. A página apresenta o emagrecimento com leveza, sem culpa e sem terrorismo nutricional, o atendimento presencial em Manaus (AM) e online, o processo, respostas a dúvidas e o contato pelo WhatsApp.

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Build e verificação

```bash
npm run build
npm run typecheck
```

O workflow `.github/workflows/verify.yml` roda build, typecheck e validação de interface (Chromium + axe) no GitHub Actions a cada push.

## Deploy na Vercel

1. Importe este repositório na Vercel (framework detectado: Next.js, ver `vercel.json`).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL` com a URL pública final (usada em metadados/Open Graph).
3. Deploy automático a cada push na branch principal.

## Dados e pendências

- WhatsApp confirmado no link da bio do Instagram (@nutriemanuelemacedo): wa.me/5592991523686. Todos os CTAs usam esse número, com mensagens pré-preenchidas por modalidade.
- Modalidades (online e presencial em Manaus), CRN-7 20396 e o posicionamento ("a dieta cabe na rotina, no prato e na vida real"; emagrecimento com leveza, sem culpa e sem terrorismo nutricional) conforme a bio e as legendas do perfil.
- Endereço do consultório e valores não confirmados nas fontes públicas — não afirmados no site.
- Paleta extraída das fotos públicas dela (preto quente #1d1710/#16110c, bronze #7a5a2e, amarelo-manteiga #d9b84a/#e6cf7a, creme #fbf6ea e marfim #faf4e6) — interpretação visual.
- Monograma "EM" vetorial criado para este site (arco + EM + ponto amarelo-manteiga); não é logo oficial — substituir pelo arquivo oficial se ela fornecer.
- Sem imagem OG por padrão (padrão do template); adicionar se solicitado.
- Confirmar com a profissional: endereço, valores e textos antes da divulgação oficial.
