# Umbelino Imóveis

Página de anúncios da Umbelino Imóveis: imóveis de alto padrão em Itapema e região.

## Como rodar

```bash
npm install
npm run dev
```

O desenvolvimento abre em http://127.0.0.1:3000.

```bash
npm run build
npm start
```

O `start` escuta em `0.0.0.0` e usa a variável `PORT`. Sem ela, a porta é 3000.

## Rotas

- `/` — página principal, com a história em scroll.
- `/politicas` — política de privacidade.
- `/callback-campaingn/san-diego/estatico` — registra a visita e abre o WhatsApp com a mensagem `SAN DIEGO | ESTÁTICO`. O nome e o formato da URL entram nessa frase, separados por `|`.
- `/callback-campaingn?name=nome-da-campanha&format=video` — o mesmo fluxo, com os parâmetros na query.

A grafia `callback-campaingn` fica assim de propósito, para coincidir com a URL do anúncio.

## Medição

A tag da Meta entra pelo layout, em todas as páginas. A política de privacidade explica a medição em linguagem comum e não publica o identificador.
