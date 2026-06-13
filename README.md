# Vue Template

Template base para aplicações Vue 3 com Vite, TypeScript, Vue Router, Pinia e Tailwind CSS.

## Requisitos

- Node.js `20.19+` ou `22.12+`
- npm

Se você usa `nvm`:

```sh
nvm use
```

## Setup

```sh
npm install
npm run dev
```

## Scripts

```sh
npm run dev        # servidor local
npm run build      # type-check + build de produção
npm run preview    # preview do build
npm run type-check # checagem TypeScript/Vue
npm run lint       # ESLint com autofix
npm run format     # Prettier
npm run test       # Vitest em modo watch
npm run test:run   # Vitest em execução única
```

## Estrutura

```txt
src/
  app/       # bootstrap da aplicação, router e estilos globais
  modules/   # funcionalidades por domínio
  shared/    # componentes, layouts e utilitários reutilizáveis
```

### `src/app`

Contém a montagem da aplicação, configuração de plugins e rotas globais.

- `main.ts`: cria o app e registra Pinia/Router.
- `router/routes.ts`: árvore de rotas.
- `router/index.ts`: criação do router e guards globais.
- `app.css`: estilos globais e componentes Tailwind compartilhados.

### `src/modules`

Cada funcionalidade deve ficar em seu próprio módulo. Um módulo pode ter:

```txt
modules/minha-feature/
  model/
  pages/
  services/
  stores/
```

Use `pages` para telas roteáveis, `stores` para estado Pinia, `services` para acesso a API/regras externas e `model` para tipos do domínio.

### `src/shared`

Use para código reaproveitado entre módulos, como componentes visuais genéricos, layouts e helpers que não pertencem a um domínio específico.

## Autenticação

O módulo `auth` vem com uma implementação mock para facilitar o desenvolvimento inicial.

- A store fica em `src/modules/auth/stores/auth.ts`.
- A integração substituível fica em `src/modules/auth/services/auth.service.ts`.
- O guard de rotas protegidas fica em `src/app/router/index.ts`.

Para conectar uma API real, troque o conteúdo de `loginWithCredentials` e `logoutSession` no service, preservando o contrato usado pela store.

## Exemplos

O módulo `samples` existe apenas como referência de Vue local state e Pinia. As rotas ficam em `/examples/*`.

Em um projeto real, remova `src/modules/samples` e as rotas de exemplo em `src/app/router/routes.ts`.
