# Relatório de defeitos 🐞

## Severidade

| Severidade | Quando usar | Exemplo |
| --- | --- | --- |
| **crítica** | Para o negócio ou perde dados | Perda de dados importantes |
| **alta** | Fluxo principal errado, com prejuízo | Pedido com valores incorretos |
| **média** | Errado, mas tem contorno ou afeta poucos casos | Erro em uma funcionalidade secundária |
| **baixa** | Incômodo, sem prejuízo | Mensagem de erro com erro de digitação |

A severidade sempre vem acompanhada do motivo, considerando quem é afetado, com que frequência e qual o prejuízo.

## DEF-01: Cobrança indevida de frete para subtotal de exatamente R$ 80,00 em `calcularFrete`

| Campo | Preenchimento |
| --- | --- |
| Item da checklist | B2 |
| Teste que expõe | `tests/unitario/carrinho-frete.test.js` — `B2: subtotal de exatamente R$ 80,00 tem frete grátis (R5)` |
| Regra violada | R5 |
| Passos para reproduzir | 1. Na raiz do projeto, execute `npx vitest run tests/unitario/carrinho-frete.test.js` (ou invoque `calcularFrete(8000)` diretamente em `src/regras.js`, onde `8000` equivale a R$ 80,00 em centavos). 2. Observe o valor de frete retornado pela função. |
| Resultado esperado | Retornar `0` (frete grátis), já que a R5 define frete grátis para subtotal de R$ 80,00 **ou mais**. |
| Resultado obtido | Retorna `800` (cobra R$ 8,00 de frete), porque `calcularFrete` usa `subtotal > FRETE_GRATIS_A_PARTIR_DE` em vez de `>=`. |
| Evidência | `AssertionError: expected 800 to be +0 // Object.is equality (- Expected: 0 / + Received: 800)` |
| Severidade | **Alta** — cobra R$ 8,00 indevidamente do cliente exatamente no valor mínimo anunciado para frete grátis, gerando erro financeiro direto no fechamento do pedido. |

## DEF-02: API aceita pedidos com mais de 10 pizzas em `POST /api/pedidos`

| Campo | Preenchimento |
| --- | --- |
| Item da checklist | B3 |
| Teste que expõe | `tests/integracao/carrinho-frete.test.js` — `B3: POST /api/pedidos com 11 pizzas devolve 400 (R4)` |
| Regra violada | R4 |
| Passos para reproduzir | 1. Na raiz do projeto, execute `npx vitest run tests/integracao/carrinho-frete.test.js` (ou envie um `POST /api/pedidos` com `telefone: "51999999999"` e 11 pizzas válidas `{ "sabores": [1], "borda": false }`). 2. Observe o status HTTP retornado pela API. |
| Resultado esperado | A API rejeitar o pedido e retornar status HTTP `400`, pois a R4 limita o pedido de 1 a 10 pizzas. |
| Resultado obtido | A API aceita a requisição, cria o pedido e retorna status HTTP `201`. |
| Evidência | `AssertionError: expected 201 to be 400 // Object.is equality (- Expected: 400 / + Received: 201)` |
| Severidade | **Média** — não impede pedidos válidos nem calcula valores errados, mas permite criar pedidos acima da capacidade operacional da cozinha e deixa a API sem validação de limite superior. |

## DEF-03: Total do pedido não considera o desconto do cupom PIZZA10 na tela

| Campo | Preenchimento |
| --- | --- |
| Item da checklist | C4 |
| Teste que expõe | `tests/e2e/cupom.spec.js` — `C4: pedido de 2 Quatro queijos com PIZZA10 mostra desconto R$ 10,40 e total R$ 93,60` |
| Regra violada | R6, R7 e R11 |
| Passos para reproduzir | 1. Acesse a página inicial da Pizzaria. 2. Adicione duas pizzas de Quatro queijos ao carrinho. 3. Acesse o carrinho. 4. Informe um telefone válido e o cupom `PIZZA10`. 5. Clique em Confirmar pedido. 6. Observe o desconto e o total apresentado. |
| Resultado esperado | Exibir desconto de R$ 10,40 e total de R$ 93,60, considerando que o subtotal é R$ 104,00 e o cupom concede 10% de desconto. |
| Resultado obtido | A tela apresenta o desconto de R$ 10,40, mas mantém o total em R$ 104,00, sem descontar o valor do cupom. |
| Evidência | Falha no teste E2E C4: o desconto aparece corretamente, mas o total exibido continua sendo R$ 104,00 em vez de R$ 93,60. |
| Severidade | **Alta** — apresenta um total incorreto ao cliente, podendo resultar em cobrança superior ao valor devido após a aplicação do cupom. |

## DEF-04: API permite cancelar pedido que já saiu para entrega

| Campo | Preenchimento |
| --- | --- |
| Item da checklist | D3 |
| Teste que expõe | `tests/integracao/status.test.js` — `D3: cancelar um pedido que saiu para entrega devolve 409` |
| Regra violada | R10 |
| Passos para reproduzir | 1. Crie um pedido pela API com telefone válido e uma pizza válida. 2. Avance o pedido uma vez, passando para `preparando`. 3. Avance novamente, passando para `saiu`. 4. Envie um `POST /api/pedidos/:id/cancelar` para esse pedido. 5. Observe o status HTTP retornado. |
| Resultado esperado | A API deve rejeitar o cancelamento e retornar HTTP `409`, pois a R10 permite cancelar somente pedidos com status `recebido`. |
| Resultado obtido | A API aceita o cancelamento e retorna HTTP `200`, mesmo com o pedido no status `saiu`. |
| Evidência | Falha no teste de integração D3: `AssertionError: expected 200 to be 409`. |
| Severidade | **Alta** — permite cancelar um pedido que já saiu para entrega, contrariando a regra de negócio e comprometendo o controle dos pedidos. |