# React + Vite

Este modelo oferece uma configuração mínima para utilizar o React no Vite, com HMR e algumas regras do ESLint.

Atualmente, dois plugins oficiais disponíveis:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Compilador do React

O React Compiler não está habilitado neste template devido ao seu impacto no desempenho de desenvolvimento e de build. Para adicioná-lo, consulte [esta documentação]
(https://react.dev/learn/react-compiler/installation).

## Expandindo a configuração do ESLint

Se você estiver desenvolvendo uma aplicação para produção, recomendamos utilizar TypeScript com regras de lint que levam em conta os tipos (type-aware lint rules) ativadas. Confira o [modelo em TS]
(https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) pra obter informações sobre como integrar o TypeScript e[`typescript-eslint`](https://typescript-eslint.io) no seu projeto.
