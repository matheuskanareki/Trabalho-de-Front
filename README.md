# OpenBoard

Plataforma interativa para publicação e busca de vagas em startups de tecnologia, feita em React.

## Integrantes
- Vinicius Bertier
- Matheus Kanareki

---

## O que foi feito

### Funcionalidades
- *Persistência de vagas:* Salva vagas publicadas no localStorage, exibindo-as na Home, nos filtros e nos detalhes.
- *Depoimentos dinâmicos:* Renderização via .map() com chaves únicas.
- *Navegação em Detalhes:* Botão "Próxima vaga" na página de detalhes.
- *Newsletter & Login:* Envio via tecla Enter e redirecionamento rápido no acesso.

### Design
- *Header & Layout:* Estilização BEM (.header__actions), espaçamentos (gap: 16px) e correção de seletores CSS (aside).
- *Cards de Vagas:* Avatar dinâmico com a inicial da empresa, alinhamento de data/horário abaixo de "candidatar-se" e prevenção de quebra de texto (white-space: nowrap).
- *Consistência visual:* Header/Footer padronizados na tela de detalhes.

---

## Tecnologias
React | React Router | JavaScript (ES6+) | CSS3 (BEM)

---

## Como Executar

```bash
git clone [https://github.com/matheuskanareki/Trabalho-de-Front.git](https://github.com/matheuskanareki/Trabalho-de-Front.git)
cd Trabalho-de-Front
npm install
npm run dev
