# Lulinha — site e painel demonstrativos

Demo responsiva em Next.js App Router + Tailwind CSS. A página pública apresenta o artista, músicas, galeria, agenda e contratação. O painel demonstra a edição de conteúdo, cadastro/remoção de shows, faixas musicais e fotos.

## Rodar localmente

Requer Node.js 20.9 ou superior.

```powershell
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Login fictício

- Usuário: `produtor`
- Senha: `lulinha-demo`
- Painel: `/admin/login`

O login não autentica no servidor. O painel guarda textos, shows, links de músicas e imagens no `localStorage` do navegador atual. As alterações não são compartilhadas com o cliente em outro dispositivo nem entre navegadores. Restaurar a demo limpa essas alterações locais.

## Integração de produção, planejada para depois

O painel serve para demonstrar fluxos. Antes de operar de verdade, integrar Supabase Auth, Postgres e Storage, com políticas RLS e validação server-side. Remover o usuário e a senha de demonstração, configurar o administrador por convite e mover upload/exclusão de imagens para o servidor. Agenda, textos e links devem ser persistidos em tabelas; fotos e áudio devem ficar no Storage.

O atual protótipo de fotos comprime arquivos para WebP e salva os dados no navegador. Isso é apenas para a demonstração; não substitui armazenamento durável. O player de áudio aceita uma URL pública e usa controles manuais com `preload="none"`.

## Deploy no Netlify

O arquivo `netlify.toml` define o comando `npm run build` e o diretório `.next`. O projeto usa Next.js com App Router; mantenha o runtime Next.js do Netlify habilitado e não configure exportação estática.

Ao importar o repositório no Netlify, use a raiz do repositório como diretório base. O `package-lock.json` deve ser enviado ao GitHub para que a instalação das dependências seja reproduzível. A versão mínima do Node.js está declarada em `package.json` (`>=20.9.0`).

O deploy pode ser conectado a um repositório GitHub depois que ele for criado. As alterações feitas no painel demonstrativo continuam locais ao navegador; o deploy não transforma o login fictício em autenticação real nem compartilha os dados entre visitantes.

## Referências

- `spotify/DESIGN.md` — referência baixada de design musical.
- `DESIGN.md` — aplicação da referência à identidade do Lulinha.
- `docs/CONTEUDO-PENDENTE.md` — conteúdo e ativos que precisam de confirmação antes de publicar.
- `docs/ARQUITETURA-DEMO.md` — limites da demo e plano de integração.
