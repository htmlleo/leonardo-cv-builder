# Leonardo Estevão Alves — CV Builder

Aplicação web gratuita para criação e exportação de currículos profissionais e acadêmicos em PDF. O projeto prioriza privacidade local, previsibilidade e uma experiência simples em português brasileiro.

## Funcionalidades

- Escolha entre currículo profissional tradicional e currículo acadêmico independente inspirado na estrutura do Currículo Lattes.
- Editor por etapas para contatos, links profissionais, perfil, experiência, formação, projetos, competências, cursos e informações adicionais.
- Editor acadêmico com formação, atuação institucional, linhas e projetos de pesquisa, publicações, eventos, produção técnica, orientações, bancas, prêmios e idiomas.
- Exportação separada de currículo acadêmico em PDF, com identificação clara de que não é um documento oficial do CNPq.
- Campos dedicados para LinkedIn, GitHub, portfólio e outros links profissionais.
- Cadastro de múltiplas experiências, formações e projetos.
- Pré-visualização do currículo durante a edição.
- Persistência automática no navegador, com recuperação segura quando os dados salvos estão inválidos.
- Validação de campos essenciais e formato de e-mail antes da exportação.
- Exportação de PDF A4 no próprio dispositivo, sem marca d'água, com paginação, rodapé e links profissionais.
- Limpeza explícita dos dados locais, com confirmação.
- Sugestão de resumo e revisão textual local baseada em regras.

> **Transparência:** a assistência de escrita atual não usa IA generativa. Nenhum currículo é enviado para um serviço de IA ou backend.

## Stack

- React 18 e TypeScript em modo estrito
- Vite 6
- jsPDF
- Lucide React
- Vitest para testes unitários
- GitHub Actions para integração contínua
- Cloudflare Pages para hospedagem estática

## Requisitos

- Node.js 20+
- npm

## Desenvolvimento

```bash
npm install
npm run dev
```

## Qualidade e build

```bash
npm run test
npm run build
```

Os testes cobrem normalização e persistência local, recuperação de dados inválidos e validação dos campos principais. O build de produção é gerado em `dist/`.

## Arquitetura

Consulte [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) para os limites atuais dos módulos, decisões técnicas e próximos passos.

## Publicação no Cloudflare Pages

- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Não são necessárias variáveis secretas para a versão atual.

## Privacidade

O currículo é armazenado no armazenamento local do navegador. Não existe conta, banco de dados remoto ou sincronização entre dispositivos nesta versão. Em computadores compartilhados, evite salvar dados pessoais. Limpar os dados do site no navegador também pode apagar o currículo.

## Roadmap técnico

- Componentização dos formulários e da prévia.
- Testes de componentes e fluxos ponta a ponta.
- Importação e exportação de backup JSON versionado.
- Modelos visuais selecionáveis, ajustes de tipografia e prévia ampliada.
- Auditoria de acessibilidade e compatibilidade.
- IA opcional por backend seguro, com limites de uso e política clara de retenção.
- Sincronização opcional somente após desenho de autenticação, autorização e exclusão de dados.

## Licença

MIT. Consulte [LICENSE](./LICENSE).
