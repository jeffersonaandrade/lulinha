# Arquitetura da demonstração

## Stack

- Next.js App Router para a página pública e rotas `/admin/login` e `/admin`.
- Tailwind CSS 4 para os layouts desktop/mobile.
- Conteúdo inicial definido em `lib/demo-content.ts`.
- `localStorage` guarda as edições de texto, shows e fotos no navegador atual.
- `sessionStorage` simula o estado de login no mesmo navegador.

## O que o cliente consegue demonstrar

- Alterar a frase de destaque, biografia, links e número de contratação.
- Informar uma URL de áudio que aparece no player público com play manual e `preload="none"`.
- Configurar links opcionais por plataforma; a página pública renderiza somente os campos preenchidos.
- Adicionar e remover shows; definir se entram na agenda pública.
- Adicionar e remover fotos. A demo reduz as imagens para WebP e grava os dados localmente.
- Abrir a página pública no mesmo navegador e conferir as alterações.

## Limites intencionais

- As credenciais aparecem na tela de login e não protegem uma API ou rota do servidor.
- As alterações não são compartilhadas com outros dispositivos, usuários ou navegadores.
- A demo não tem banco de dados, servidor de arquivos, backups ou sincronização.
- O armazenamento local do navegador tem limite; fotos em excesso podem esgotá-lo.
- Portanto, este painel demonstra experiência e fluxo, não é adequado para uso real.

## Etapa posterior: Supabase

Quando o cliente aprovar a estrutura, migrar os dados para Supabase:

- Auth por convite, sem cadastro público.
- Tabela de perfil/conteúdo do artista.
- Tabela de agenda com estado `draft`/`published`.
- Tabela de galeria com chave do arquivo, legenda, texto alternativo e posição.
- Storage para fotos e trechos de áudio.
- RLS para permitir leitura pública de registros publicados e escrita somente para a conta de produção.
- Operações de upload e exclusão devem manter linha de banco e arquivo consistentes.

O telefone, Instagram e vídeo do YouTube fornecidos já estão nos dados iniciais da demonstração. A versão real ainda depende de foto autorizada, biografia aprovada, um arquivo/URL de áudio oficial, eventos confirmados e validação do canal de contratação.
