## A1

📌 Para guardar:
- **Regra (R2):** O preço da pizza é sempre o do sabor mais caro escolhido (em centavos: `5200` e `4400`).
- **Nível (Unitário):** Testa a função pura `precoDaPizza` isoladamente, sem subir API nem abrir navegador.
- **Técnica:** Combinações de 2 e 3 sabores (teste funcional) para garantir que o maior valor vence, e não a soma nem a média.

## A2

📌 Para guardar:
- **Regra (R1):** Uma pizza válida precisa ter de 1 a 3 sabores do cardápio.
- **Nível (Unitário):** Testa a função pura `pizzaValida` de forma isolada, sem depender de rotas da API ou telas.
- **Técnica (Valor-limite):** Testa exatamente as fronteiras válidas (1 e 3) e os vizinhos inválidos (0 e 4), onde erros de comparação costumam acontecer.

## A3

📌 Para guardar:
- **Regra (R1):** A API deve rejeitar com status HTTP `400` um pedido cuja pizza tenha 4 sabores.
- **Nível (Integração):** Testa a rota `POST /api/pedidos` junto com a validação de negócio via `supertest`, sem abrir navegador.
- **Cuidado no payload:** Enviar `telefone` válido no corpo da requisição garante que o `400` veio da violação da R1 e não de outro campo obrigatório ausente.

## A4

📌 Para guardar:
- **Regras (R2 e R3):** O preço da pizza usa o sabor mais caro entre Calabresa e Portuguesa (R$ 48,00) somado aos R$ 8,00 da borda recheada, fechando em R$ 56,00.
- **Nível (E2E):** Testa o sistema inteiro de ponta a ponta num navegador real via Playwright — interface HTML, JS do front-end, `localStorage`, navegação entre páginas e resposta da API (`/api/sabores` e `/api/orcamento`).
- **Compatibilidade no Windows:** Usar `env: { PORT: "3100" }` no `playwright.config.js` evita o erro de sintaxe do `PORT=3100` no terminal do Windows e funciona em qualquer sistema operacional.

## B1

📌 Para guardar:
- **Regra (R5):** O frete custa R$ 8,00 (`800` centavos) quando o subtotal fica abaixo de R$ 80,00.
- **Valor-limite:** Testar `7999` (R$ 79,99) valida exatamente o último centavo antes da faixa de frete grátis.

## B2

📌 Para guardar:
- **Regra (R5):** O frete deve ser grátis quando o subtotal for de R$ 80,00 **ou mais** (`>= 8000` centavos).
- **Bug encontrado (`src/regras.js`):** A função `calcularFrete` compara com `subtotal > FRETE_GRATIS_A_PARTIR_DE` em vez de `>=`. Para exatamente `8000` (R$ 80,00), devolveu `800` (R$ 8,00) em vez de `0`.
- **Valor-limite:** Esse tipo de erro (*off-by-one*) não aparece com valores abaixo ou acima do limite — só é pego testando exatamente a fronteira (`8000`).

## B3

📌 Para guardar:
- **Regra (R4):** Um pedido pode ter no máximo 10 pizzas; acima disso a API deve rejeitar com HTTP `400`.
- **Bug encontrado (`POST /api/pedidos`):** Ao enviar 11 pizzas válidas com telefone válido, a API aceitou o pedido e devolveu `201` em vez de `400`.
- **Isolamento no teste:** Enviar telefone válido e pizzas válidas (1 sabor cada) garante que a falha vem especificamente da falta de validação do limite máximo de pizzas.

## B4

📌 Para guardar:
- **Regras (R5 e R11):** Com 2 pizzas de Quatro queijos (subtotal de R$ 104,00, acima de R$ 80,00), a tela do carrinho mostra "Frete grátis" e total de R$ 104,00, refletindo exatamente o cálculo da API.
- **Relação com o B2:** Como `10400 > 8000` é verdadeiro mesmo com o bug do `>` no lugar de `>=`, o E2E passou normalmente — mostrando por que o teste unitário de valor-limite (B2) foi essencial para expor o erro.