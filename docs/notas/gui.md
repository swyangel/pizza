## C1

O cupom PIZZA10 oferece 10% de desconto sobre o subtotal, conforme a regra R7.

O teste é unitário porque verifica diretamente uma função, sem precisar executar a aplicação inteira.

O cálculo é feito em centavos: 10% de 9000 resulta em 900 centavos, equivalente a R$ 9,00.
## C2

O sistema deve recusar cupons inexistentes, retornando HTTP 400, conforme a regra R7.

O teste é de integração porque realiza uma requisição à API utilizando Supertest e verifica a resposta.

A técnica utilizada é verificar o código HTTP retornado pela requisição.
## C3

O sistema permite que cada telefone utilize o cupom PIZZA10 apenas uma vez, conforme a regra R8.

O teste é de integração porque realiza requisições à API e verifica as respostas recebidas.

Foram verificadas três situações: primeiro uso do cupom, tentativa de reutilização pelo mesmo telefone e utilização por outro telefone.