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

