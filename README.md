# OpenBoard

## Integrantes
- Vinicius Bertier
- Matheus Kanareki

## Melhorias de design


## Melhorias de funcionalidade
- Persistência local e exibição dinâmica de novas vagas na Home: Além da função `salvar()` no formulário de publicação (`PublicarVaga.jsx`), as vagas criadas pelo usuário são armazenadas no `localStorage` do navegador (`obterVagas` e `adicionarVaga` em `src/data/vaga.js`). Com isso, a vaga publicada passa a aparecer imediatamente na listagem da página inicial, entra na filtragem por tipo, área e localização (`Vagas.jsx`) e também pode ser aberta na página de detalhes (`VagaDetalhe.jsx`).
- **Renderização dinâmica dos depoimentos:** Refatoração da lista de depoimentos para utilizar dados estruturados renderizados via `.map()` com `key` única (`Depoimentos.jsx`).