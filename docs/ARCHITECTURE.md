# Arquitetura

## Visão geral

O CV Builder é uma SPA React + TypeScript, compilada pelo Vite e publicada como conteúdo estático no Cloudflare Pages.

## Limites atuais

- **Apresentação:** `src/App.tsx` e `src/styles.css` implementam o fluxo de edição e a prévia.
- **Domínio:** `src/types.ts` define o modelo de currículo.
- **Persistência:** `src/lib/storage.ts` normaliza dados legados/corrompidos e encapsula falhas do armazenamento local.
- **Validação:** `src/lib/validation.ts` concentra regras de integridade dos campos essenciais.
- **Exportação:** `src/lib/pdf.ts` gera o documento no navegador.

## Decisões

1. Os dados do currículo permanecem no dispositivo; não há API nem sincronização remota.
2. Falhas de leitura/escrita no armazenamento não devem derrubar a aplicação.
3. Dados persistidos são tratados como entrada não confiável e normalizados antes de chegar à interface.
4. Recursos de IA generativa não são anunciados enquanto não existir integração real e segura.

## Próximas decisões técnicas

- Extrair formulários e componentes de prévia para módulos independentes.
- Adicionar testes de componentes e testes ponta a ponta.
- Introduzir importação/exportação JSON versionada.
- Auditar acessibilidade com teclado e leitores de tela.
- Se houver IA remota, implementar backend com proteção de segredos, limites de uso e política de retenção explícita.
