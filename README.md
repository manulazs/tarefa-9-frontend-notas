# Tarefa 9 - Front-end de Notas

Front-end estatico em HTML, CSS e JavaScript puro para consumir a API de notas publicada no Render.

## Estrutura

```text
index.html
css/
  styles.css
js/
  config.js
  app.js
```

## Executar localmente

Abra o arquivo `index.html` no navegador ou use um servidor estatico local:

```bash
python3 -m http.server 5173
```

Depois acesse:

```text
http://localhost:5173
```

## Configuracao

A URL base da API fica em `js/config.js`.

Durante o desenvolvimento local:

```js
const API_BASE_URL = "http://localhost:3000";
```

Depois do deploy no Render, troque o valor pela URL publica da API:

```js
const API_BASE_URL = "https://SEU-SERVICO-RENDER.onrender.com";
```

## Deploy no GitHub Pages

1. Envie este projeto para um repositorio GitHub separado.
2. Abra `Settings > Pages`.
3. Em `Build and deployment`, selecione `Deploy from a branch`.
4. Escolha `main` e a pasta `/root`.
5. Salve e aguarde a publicacao.

URL esperada:

```text
https://SEU-USUARIO.github.io/tarefa-9-frontend-notas/
```

## Funcionalidades

- Criar notas.
- Listar notas.
- Editar notas.
- Excluir notas.
- Exibir mensagens de sucesso e erro.
- Consumir a API Express publicada no Render.
