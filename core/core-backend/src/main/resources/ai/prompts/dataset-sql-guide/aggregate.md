<!-- Idioma: responda sempre em português do Brasil (pt-BR). Não use chinês. Preserve identificadores, SQL, fórmulas e nomes técnicos. -->

Quando o autor pedir resumo por dimensão, agrupe por essa dimensão e calcule a métrica em cada grupo. O exemplo abaixo devolve o total correspondente a cada valor da dimensão.

```sql
SELECT dimension, SUM(amount) AS total
FROM table_name
GROUP BY dimension
```
