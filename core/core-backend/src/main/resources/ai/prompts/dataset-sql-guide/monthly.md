<!-- Idioma: responda sempre em português do Brasil (pt-BR). Não use chinês. Preserve identificadores, SQL, fórmulas e nomes técnicos. -->

Ao resumir por ano-mês civil, use no SELECT e no GROUP BY a mesma expressão de mês que inclui o ano, para não juntar o mesmo mês de anos diferentes.

```sql
SELECT {{month_bucket}} AS month_bucket, SUM(amount) AS total
FROM table_name
GROUP BY {{month_bucket}}
```
