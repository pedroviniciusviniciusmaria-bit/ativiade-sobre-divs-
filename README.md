# Testes do style.css

Suite de testes unitários para o arquivo `style.css` deste projeto.
Utiliza **Jest** + pacote **css** (parser CSS) para fazer asserções
sobre seletores, propriedades e valores do CSS.

## O que está sendo testado

- Presença de cada seletor (incluindo pseudo-classes `:hover` e `:active`)
- Valor das principais propriedades CSS
- Reset universal (`*`)
- Estados visuais (padrão, hover, active)
- Layout (flexbox, gaps, dimensões, cores)

## Estrutura

```
.
├── style.css
├── package.json
├── tests/
│   ├── helpers/
│   │   └── cssLoader.js   # utilitário para parsear o CSS
│   └── style.test.js      # suite de testes
```

## Como rodar

```bash
npm install
npm test
```

## Como funciona a estratégia de teste

Como CSS é uma linguagem declarativa (sem "funções" para chamar),
o teste é feito em cima do **AST** gerado pelo parser `css`. Cada
seletor do `style.css` vira um `describe()` no Jest, e cada
propriedade/valor vira um `test()`. Se alguém alterar o CSS sem
atualizar os testes, eles quebram — o que força uma mudança
consciente.
