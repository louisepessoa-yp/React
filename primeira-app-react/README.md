# Primeira aplicação React

Projeto criado com Vite (template React) para a atividade de introdução a React.
Contém os componentes Header, Footer, Card e Lista, organizados em `src/components`.

## Como rodar

    npm install
    npm run dev

## Reflexão

**Explique a diferença entre a abordagem imperativa (JavaScript puro/manipulação do DOM) e a declarativa (React). Por que o Virtual DOM otimiza a performance?**

Na abordagem imperativa, com JavaScript puro, o programador diz ao navegador *como* fazer cada passo: buscar o elemento com `querySelector`, criar os nós com `createElement`, preencher o conteúdo e inserir com `appendChild`. Se os dados mudam, também é preciso lembrar de atualizar o DOM manualmente, e isso deixa o código longo e fácil de errar conforme a aplicação cresce.

Na abordagem declarativa, usada pelo React, o programador descreve *como a tela deve ficar* a partir dos dados, usando JSX e componentes. Por exemplo, um `map` sobre um array retorna os `<li>` da lista. Quando os dados mudam, o React se encarrega de atualizar a interface, sem precisarmos manipular o DOM.

O Virtual DOM é uma cópia leve da interface, feita de objetos JavaScript. Quando o estado muda, o React gera uma nova árvore, compara com a anterior (processo chamado de reconciliação) e descobre exatamente o que mudou. Depois aplica no DOM real apenas essas diferenças. Isso otimiza a performance porque mexer no DOM real é custoso, e o React evita redesenhar a página inteira, alterando só o necessário.