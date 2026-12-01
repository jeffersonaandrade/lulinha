# Direcao visual - Lulinha

## Referencia de estrutura

A arquitetura se inspira no fluxo one-page do site oficial do Grupo Menos e Mais e nas referencias enviadas: navegacao fixa, hero imersivo, musica, agenda, relacionamento com fas, fotos, biografia e contato. A identidade, os textos e os componentes visuais sao proprios do Lulinha. Nao reutilizar logotipos, fotografias ou textos exclusivos de outros artistas.

## Identidade da demonstracao

- Fundo carvao `#0A0A0A`, superficies `#141414` e `#1C1C1C`.
- Coral `#F05B43` nas chamadas de acao e ambar `#FFC260` nos detalhes.
- Texto branco e cinza auxiliar `#A3A3A3`.
- Montserrat nos titulos e DM Sans nos textos e controles.
- O favicon e somente um pandeiro, sem iniciais, ondas sonoras ou elementos que parecam outra marca.
- A capa do video informado pelo contratante funciona como imagem provisoria ate a producao enviar fotos oficiais.

## Ordem e comportamento das secoes

1. Header translucido fixo, com marca centralizada e navegacao dividida; menu de tela cheia no celular.
2. Hero em tela cheia, com foto, nome do artista em destaque e CTAs de musica e contratacao.
3. Faixa de video em destaque imediatamente depois do hero, com foto de fundo, player central e marquee "ASSISTA AGORA" entre a foto e o player. O iframe so carrega depois do clique.
4. Musicas em carrossel horizontal com scroll snap e links das plataformas cadastrados no painel.
5. Agenda em cartoes horizontais grandes com scroll snap. Datas iniciais sao ficticias, marcadas como exemplos e removiveis no painel.
6. Banner de relacionamento com fas direcionado ao Instagram oficial; nao simula login de fa-clube.
7. Galeria em mosaico alimentada pelas fotos publicadas no painel.
8. Biografia em duas colunas, com foto e texto.
9. Contato em layout de foto e blocos para shows, redes oficiais e musica em destaque. E-mails de imprensa e parcerias ficam pendentes de confirmacao.
10. Rodape com redes, autoria e acesso a demonstracao do painel.

## Limites da demo

- Layout mobile-first; agenda e musicas usam rolagem horizontal nativa com `scroll-snap`.
- Animacao decorativa respeita `prefers-reduced-motion`.
- Audio nunca toca automaticamente e usa `preload="none"`.
- Fotos oficiais, outras faixas, emails comerciais, loja e materiais de download dependem de dados fornecidos pela producao.
- O painel e uma demonstracao local. Autenticacao real, armazenamento compartilhado e publicacao exigem integracao futura com Supabase.
