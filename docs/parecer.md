## Critério de saída (definido pelo tech lead)

1. Todos os itens da checklist implementados e rodando.
2. **Nenhum defeito de severidade crítica ou alta em aberto.**

## Resumo dos testes

| Fluxo | Itens | ✅ Passaram | ❌ Falharam |
| --- | --- | --- | --- |
| A: Montar pizza | 4 | 4 | 0 |
| B: Carrinho e frete | 4 | 2 | 2 |
| C: Cupom | 4 | 3 | 1 |
| D: Status e cancelamento | 4 | 3 | 1 |
| **Total** | **16** | **12** | **4** |

## Defeitos em aberto

| Defeito | Severidade | Bloqueia a release? |
| --- | --- | --- |
| DEF-01 | Alta | Sim |
| DEF-02 | Média | Não |
| DEF-03 | Alta | Sim |
| DEF-04 | Alta | Sim |

## Decisão

**NO-GO**

## Justificativa

O aplicativo não pode ir para produção porque não atende ao critério de saída 2, pois existem defeitos de severidade alta em aberto.

Entre os bloqueadores estão:

- **DEF-01:** cobrança indevida de frete para subtotal de exatamente R$ 80,00, violando a R5.
- **DEF-03:** o total do pedido não considera corretamente o desconto do cupom PIZZA10 na tela, violando as regras R6, R7 e R11.
- **DEF-04:** a API permite cancelar pedidos que já saíram para entrega, violando a R10.

Para que a decisão passe de **NO-GO** para **GO**, o desenvolvimento precisa corrigir todos os defeitos bloqueadores em aberto (DEF-01, DEF-03 e DEF-04).

Após as correções, o QA deverá reexecutar a suíte completa (`npm test` e `npm run test:e2e`), confirmando que os testes passaram sem causar regressões nos demais fluxos.

O DEF-02, de severidade média, não bloqueia a release conforme o critério definido pelo tech lead, mas sua correção continua recomendada.