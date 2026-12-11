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
## C4

O teste E2E verifica a aplicação do cupom PIZZA10 em um pedido com duas pizzas de Quatro Queijos.

O desconto de R$ 10,40 aparece corretamente na tela, mas o total apresentado é R$ 104,00, quando deveria ser R$ 93,60, conforme as regras R6, R7 e R11.

O teste utiliza Playwright para simular a realização de um pedido pela interface e verificar os valores apresentados ao cliente.

O resultado foi uma falha, indicando uma divergência entre o comportamento da aplicação e o esperado na especificação.
## D1

O teste verifica se os status de um pedido seguem a sequência recebido, preparando, saiu e entregue, conforme a regra R9.

É um teste unitário porque verifica diretamente a função proximoStatus(), sem precisar executar a aplicação inteira.

Foram verificadas as três transições possíveis entre os status.
## D2

O teste verifica se um pedido com status recebido pode ser cancelado, conforme a regra R10.

É um teste de integração porque realiza uma requisição para criar o pedido e outra para cancelá-lo, verificando as respostas da API.

O resultado foi aprovado: o cancelamento retornou HTTP 200 e o status do pedido passou para cancelado.
## D3

O teste verifica se um pedido que já saiu para entrega pode ser cancelado, conforme a regra R10.

É um teste de integração porque cria um pedido, avança seu status pela API e tenta realizar o cancelamento.

O resultado foi uma falha: a API retornou HTTP 200, quando deveria retornar HTTP 409. Isso indica que a aplicação está permitindo cancelar pedidos que já saíram para entrega.