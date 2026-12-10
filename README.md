# Leonardo Estevão Alves — CV Builder

Aplicação web gratuita para criar, editar e exportar currículos profissionais em PDF.

## Recursos do MVP
- Editor por etapas: dados pessoais, resumo, experiência, formação e competências.
- Pré-visualização atualizada enquanto o currículo é editado.
- Salvamento automático no armazenamento local do navegador.
- Exportação de PDF no próprio dispositivo, sem marca d'água e sem cobrança.
- Sugestão inicial de resumo e revisão textual básica executadas localmente.
- Layout responsivo para desktop e dispositivos móveis.

> **Transparência:** a assistência de escrita desta primeira versão usa regras locais. Ainda não há integração com um modelo de IA generativa. A interface não envia dados pessoais para um serviço de IA.

## Stack
- React 18 + TypeScript
- Vite
- jsPDF
- Lucide React
- CSS responsivo

## Requisitos
- Node.js 20+
- npm

## Desenvolvimento local
```bash
npm install
npm run dev
```

## Build de produção
```bash
npm run build
npm run preview
```

O build estático é gerado na pasta `dist/`.

## Publicação no Cloudflare Pages
1. Importe este repositório no Cloudflare Pages.
2. Escolha **Create a project > Connect to Git** e selecione `htmlleo/leonardo-cv-builder`.
3. Configure o comando de build como `npm run build`.
4. Configure o diretório de saída como `dist`.
5. Não é necessário configurar variáveis secretas para o MVP atual.

## Privacidade e dados
O currículo fica no armazenamento local do navegador usado pela pessoa. Não há cadastro, banco de dados ou sincronização em nuvem nesta versão. Em um computador compartilhado, não salve informações pessoais. Limpar os dados do site no navegador pode apagar o currículo armazenado.

## Arquitetura e próximos passos
A primeira entrega prioriza um fluxo funcional, local-first e de baixo custo operacional. Próximas evoluções planejadas:
- Modelos visuais adicionais e opções de personalização.
- Testes unitários e testes de interface.
- Revisão gramatical mais abrangente.
- Integração opcional com IA generativa por backend seguro, sem expor chaves no navegador.
- Importação/exportação estruturada e acessibilidade auditada.
- Autenticação e sincronização em nuvem opcionais, com políticas de acesso e exclusão de dados.

## Licença
MIT. Consulte [LICENSE](./LICENSE).
