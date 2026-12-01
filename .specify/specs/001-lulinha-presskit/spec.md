# Feature: Site e painel demonstrativos do Lulinha

## Objetivo

Apresentar o cantor de pagode a contratantes em uma página pública responsiva e demonstrar um fluxo de administração que permita editar textos, incluir/remover fotos e gerenciar uma agenda. Esta entrega é uma demo sem conexão com backend. A versão de produção será integrada ao Supabase em etapa futura.

## User stories

### P1 — Conhecer e ouvir o artista

Como contratante, quero reconhecer o estilo e a proposta do Lulinha rapidamente, acessar os canais oficiais e, quando houver áudio oficial, dar play voluntariamente.

**Critérios de aceite**

- A página identifica Lulinha como cantor de pagode.
- Os links de contato e Instagram apontam aos canais fornecidos pelo usuário.
- O áudio é opcional, tem controles visíveis e não toca nem carrega antecipadamente.
- Não inventar faixas, visualizações, prêmios, casas de show ou depoimentos.

### P1 — Consultar agenda e contratar

Como contratante, quero ver apenas shows publicados pela produção e localizar o WhatsApp de contratação.

**Critérios de aceite**

- A demo distingue rascunhos de shows publicados.
- Datas são exibidas com local e cidade informados no painel.
- Links de ingresso são opcionais e só aparecem se fornecidos.
- Sem datas, a página mostra um estado vazio claro.

### P1 — Gerenciar conteúdo na demonstração

Como produtor, quero entrar no painel fictício, editar texto e contatos, adicionar/remover shows e incluir/remover fotos para demonstrar como o site poderá ser atualizado.

**Critérios de aceite**

- A rota `/admin/login` apresenta credenciais fictícias de forma explícita.
- A rota `/admin` demonstra edição de perfil, agenda e galeria.
- O fluxo salva alterações apenas no `localStorage` do navegador atual.
- A interface informa que o login e o armazenamento não são seguros nem compartilhados.
- O administrador pode restaurar o conteúdo inicial da demo.

### P2 — Usar em celular e com acessibilidade

Como visitante ou produtor, quero navegar em celular e com teclado.

**Critérios de aceite**

- A página pública e o painel usam layouts responsivos em Tailwind.
- A navegação móvel expõe estado aberto/fechado.
- Formulários têm labels, mensagens de erro/status e foco visível.
- Movimento decorativo respeita `prefers-reduced-motion`.

## Requisitos para a etapa de produção

- Substituir o login fictício por Supabase Auth e proteger mutações no servidor.
- Persistir perfil e agenda no Postgres e fotos/áudios no Supabase Storage.
- Aplicar RLS: leitura pública apenas de conteúdo publicado; gravação limitada à conta de administrador.
- Ter fluxo de convite/recuperação de acesso sem registro público.
- Definir regras de formato e tamanho para imagem e áudio, exclusão segura de arquivos e backups.
- Substituir arte e textos provisórios por material oficial autorizado.

## Fora de escopo desta demo

- Conexão com banco/API, auth real, upload remoto, sincronização entre dispositivos e publicação de agenda para vários usuários.
- Orçamentos, disponibilidade de datas, pagamento ou gestão de contratos.
- Publicação de mídia sem autorização do artista.
