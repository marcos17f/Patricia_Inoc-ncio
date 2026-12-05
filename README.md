# Patricia Inocêncio · Corretora de Imóveis de Alto Padrão

Site de apresentação da corretora Patricia Inocêncio (CRECI 310455-F, São Paulo, especialista em W Residences). Next.js 16 + TypeScript, CSS puro.

Produção: https://patriciainocencio.vercel.app (publica sozinho a cada `git push` em `main`).

## Rodar

```bash
npm install
npm run dev -- -p 3350
npm run build   # confere a build de produção
```

## Estrutura

| Caminho | O que é |
|---|---|
| `src/app/page.tsx` | Home: hero, atuação + busca, W Residences (3 vídeos com voz), tour em tela cheia, galeria, Sobre, vídeo final, agendamento, rodapé |
| `src/app/imoveis/page.tsx` | Resultado da busca (`/imoveis?...`), Server Component |
| `src/lib/contact.ts` | WhatsApp, Instagram e CRECI |
| `src/lib/imoveis.ts` | Lista de imóveis, localidades sugeridas e `filtrarImoveis` |
| `src/components/BuscaImovel/` | Barra de busca e modal "Mais filtros" (CSS Modules, `lucide-react`) |
| `src/components/Media.tsx` | Vídeo que só toca visível, com botão de som opcional |
| `src/components/Interactive.tsx` | Menu, tour com cenas no scroll, parallax, agendamento |
| `src/components/WhatsAppChat.tsx` | Chat flutuante que continua no WhatsApp |
| `public/media` | Vídeos e fotos tirados do Instagram dela (com autorização) |

## Vídeos e som

Os vídeos tocam mudos, em loop, só quando aparecem na tela. Nos vídeos em que ela fala (`sound` no `Media`) há o botão "Ouvir a Patricia". Só um vídeo fala por vez: ao ligar o som de um, os outros são silenciados; ao sair da tela, o vídeo pausa e silencia. O navegador exige o clique para liberar o áudio.

## Busca de imóveis

Barra com pretensão, tipo, texto livre (com sugestão de localidades) e modal de filtros. Envia para `/imoveis?pretensao=...&tipo=...&q=...&quartos=...`, omitindo campos vazios. A busca de texto ignora acentos e maiúsculas, e digitar "alto padrão" retorna todos.

Limite conhecido (marcado com `shortcut:` em `src/lib/imoveis.ts`): os dados só têm "W Residences · São Paulo". Bairro, quartos, banheiros e mobiliado ainda não existem, então esses filtros quase não restringem nada.

## Pendências

- Bio completa e história dela para o texto do Sobre (hoje só tem uma frase factual).
- Ficha de cada imóvel (bairro, metragem, quartos, preço) para os filtros funcionarem de verdade.
- O hero principal é um vídeo gerado por IA (apartamento genérico, não é imóvel dela). Avisar ou trocar por vídeo real.
- Vídeos pesados (hero e finais): comprimir mais se o carregamento no 4G incomodar.
- Spec Kit (`.specify`) ainda não iniciado.

Desenvolvido por MarcosLab.
