# Relatório de defeitos 🐞

Um bloco por defeito encontrado. Copiem o modelo (DEF-01) quantas vezes precisarem. Antes de
entregar, apaguem este parágrafo e o exemplo.

## Severidade

| Severidade | Quando usar | Exemplo (MatriculaJá) |
| --- | --- | --- |
| **crítica** | para o negócio ou perde dados | matrícula confirmada some do banco depois de um trancamento |
| **alta** | fluxo principal errado, com prejuízo | turma cheia aceita mais uma matrícula (o DEF-00 abaixo) |
| **média** | errado, mas tem contorno ou afeta poucos casos | relatório de ocupação soma as vagas por curso; o coordenador consegue ver turma a turma |
| **baixa** | incômodo, sem prejuízo | mensagem de erro com erro de digitação |

A severidade sempre vem com o **porquê**: quem é afetado, com que frequência e qual o prejuízo.

---

## Exemplo preenchido (de outro sistema: o MatriculaJá, das aulas)

> Só para mostrar o nível de detalhe esperado. Não é um defeito da Pizzaria.

### DEF-00: turma com vagas esgotadas aceita mais uma matrícula

| Campo | Preenchimento |
| --- | --- |
| Item da checklist | na Pizzaria, o código do item (ex.: A1) |
| Teste que expõe | `tests/integracao/matriculas.test.js`, "recusa matrícula em turma cheia" |
| Regra violada | RN-1 |
| Passos para reproduzir | 1. Criar uma turma com `vagas_totais = 2`. 2. Matricular dois alunos (`POST /matriculas`, os dois recebem `201`). 3. Matricular um terceiro aluno na mesma turma. |
| Resultado esperado | `409` com a mensagem `Turma sem vaga disponível`, e a turma continua com 2 vagas ocupadas (RN-1: só aceita se `vagas_ocupadas < vagas_totais`) |
| Resultado obtido | `201`: a matrícula foi criada e a turma ficou com 3 vagas ocupadas de 2 |
| Evidência | `expected 201 to be 409` no `npm test`; `GET /turmas/7` devolve `{ "vagas_totais": 2, "vagas_ocupadas": 3 }` |
| Severidade | **alta**: fluxo principal (matrícula) errado; a turma fica com mais alunos que lugares, e alguém vai ser desmatriculado depois |

---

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