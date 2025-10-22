# Banco Web Tests — Automação com Cypress

Este repositório contém uma suíte de testes automatizados com Cypress e JavaScript, criada para demonstrar aos alunos da Mentoria 2.0 como organizar e automatizar testes end-to-end em uma aplicação web bancária.

O objetivo do projeto é servir como material de apoio prático: mostrar organização do código com Custom Commands, uso de fixtures, execução de testes em linha de comando e geração de relatórios com mochawesome.

## Componentes do projeto

- Cypress (test runner) — configurações em `cypress.config.js`.
- Custom Commands — arquivos em `cypress/support/commands/` que encapsulam ações comuns (login, transferência, helpers).
- Fixtures — dados de teste em `cypress/fixtures/` (ex.: `credenciais.json`).
- Testes E2E — arquivos em `cypress/e2e/` (`login.cy.js`, `transferencia.cy.js`).
- Mochawesome Reporter — integrado via `cypress-mochawesome-reporter` para gerar relatórios HTML/JSON. Configurado em `cypress.config.js`.
- Scripts npm — definidos em `package.json` para executar Cypress.

## Pré-requisitos

Antes de executar os testes certifique-se de ter:

- Node.js (recomenda-se versão LTS atual) e npm/ yarn instalados.
- As dependências do projeto instaladas (`node_modules`) — veja seção Instalação.
- A API backend do projeto em execução: https://github.com/juliodelimas/banco-api
- A aplicação web em execução: https://github.com/juliodelimas/banco-web

Observação: os testes usam `baseUrl` configurado como `http://localhost:4000` (definido em `cypress.config.js`). Ajuste a porta se sua aplicação web estiver em outra porta.

## Instalação (um dia)

Passos rápidos para preparar o ambiente — estimativa: um dia útil incluindo instalação das aplicações dependentes se necessário.

1. Clone este repositório e acesse a pasta:

```powershell
git clone https://github.com/adrianabussolo/banco-web-tests.git
cd banco-web-tests
```

2. Instale dependências:

```powershell
npm install
```

3. Garanta que a API (`banco-api`) e a aplicação web (`banco-web`) estejam em execução nas portas esperadas. Por padrão a `baseUrl` do Cypress aponta para `http://localhost:4000`.

4. (Opcional) Abra a interface do Cypress para debug:

```powershell
npm run cy:open
```

## Como executar os testes

Executar todos os testes em modo headless (usado em CI):

```powershell
npm test
```

Executar em modo headed (visível) / depuração:

```powershell
npm run cy:headed
```

Abrir o Cypress Test Runner (UI):

```powershell
npm run cy:open
```

## Relatórios

Os relatórios são gerados pelo `cypress-mochawesome-reporter`. Após a execução dos testes, os artefatos de relatório (HTML/JSON) serão salvos na pasta configurada pelo reporter (padrões do plugin). Neste repositório um relatório HTML já existe em `cypress/reports/html/index.html` como exemplo gerado.

Abra `cypress/reports/html/index.html` no navegador para visualizar o relatório de execução com detalhes, capturas e tempo de execução.

## Testes incluídos

Arquivos de teste principais:

- `cypress/e2e/login.cy.js`
  - Caso: "Login com dados válidos deve permitir entrada no sistema" — usa `fazerLoginComCredenciaisValidas`.
  - Caso: "Login com dados inválidos deve apresentar mensagem de erro" — usa `fazerLoginComCredenciaisInvalidas` e valida toast de erro.

- `cypress/e2e/transferencia.cy.js`
  - Caso: "Deve transferir quando informo dados e valor validos" — faz login e realiza transferência; valida mensagem de sucesso.
  - Caso: "Deve apresentar erro quando tentar transferir mais que 5 mil sem token" — realiza transferência de valor alto e valida mensagem de autenticação necessária.

Cada teste segue um padrão Arrange/Act/Assert: prepara o cenário com `cy.visit('/')`, executa ações via Custom Commands e valida mensagens ou estados na interface.

## Custom Commands (documentação)

Os comandos customizados ficam em `cypress/support/commands/` e são importados em `cypress/support/commands.js`.

Descrição dos comandos disponíveis:

- `fazerLoginComCredenciaisValidas()`
  - Local: `cypress/support/commands/login.js`
  - O que faz: lê `cypress/fixtures/credenciais.json` na chave `valida` e preenche os campos `#username` e `#senha`, em seguida clica no botão `Entrar`.

- `fazerLoginComCredenciaisInvalidas()`
  - Local: `cypress/support/commands/login.js`
  - O que faz: lê `cypress/fixtures/credenciais.json` na chave `invalida`, preenche os campos e clica em `Entrar`.

- `realizarTransferencia(contaOrigem, contaDestino, valor)`
  - Local: `cypress/support/commands/transferencia.js`
  - Parâmetros: `contaOrigem` (string), `contaDestino` (string), `valor` (string ou número)
  - O que faz: seleciona opções nas comboboxes de origem e destino usando `selecionarOpcaoNaCombobox`, preenche o campo `#valor` e clica em `Transferir`.

- `verificarMensagemNoToast(mensagem)`
  - Local: `cypress/support/commands/common.js`
  - Parâmetros: `mensagem` (string)
  - O que faz: procura o elemento `.toast` e verifica que seu texto é igual ao informado.

- `selecionarOpcaoNaCombobox(labelDoCampo, opcao)`
  - Local: `cypress/support/commands/common.js`
  - Parâmetros: `labelDoCampo` (id do `for` do label), `opcao` (texto da opção a clicar)
  - O que faz: localiza o campo pelo `label[for="..."]`, abre a combobox e clica na opção desejada.

Exemplo de uso em testes:

```javascript
cy.fazerLoginComCredenciaisValidas()
cy.realizarTransferencia('Maria Oliveira', 'João da Silva', '11')
cy.verificarMensagemNoToast('Transferência realizada!')
```

## Estrutura dos fixtures

O fixture `cypress/fixtures/credenciais.json` tem a forma:

```json
{
  "valida": { "usuario": "julio.lima", "senha": "123456" },
  "invalida": { "usuario": "julio.lima", "senha": "654321" }
}
```

## Dicas e notas

- Se os testes falharem por problemas de conexão, verifique se a API (`banco-api`) está respondendo e se a aplicação web está servindo corretamente.
- Para rodar testes seletivos, use tags/grep ou edite temporariamente os arquivos `.cy.js` para usar `.only` no `it` ou `describe`.
- O reporter `cypress-mochawesome-reporter` salva screenshots e vídeos conforme a configuração do Cypress. Verifique as pastas `cypress/screenshots/` e `cypress/videos/` após a execução.

## Contribuição

Pull requests e issues são bem-vindos. Use o repositório para fins educacionais e ajuste paths/ports conforme seu ambiente local.

---

Arquivo criado para a Mentoria 2.0 — material demonstrativo de automação com Cypress.
