<!-- Idioma: responda sempre em português do Brasil (pt-BR). Não use chinês. Preserve identificadores, SQL, fórmulas e nomes técnicos. -->

Una os dois lados com a condição indicada explicitamente pelo autor ou com um relacionamento cadastrado válido. Relacionamentos gerados por IA e mantidos manualmente podem ser usados. Cada par de campos de uma chave composta é ligado por AND. Use LEFT JOIN quando for preciso preservar todas as linhas da tabela inicial.

Quando o gráfico usar detalhe, devolva dimensões e métricas na granularidade pedida. Se o autor pedir resumo agrupado, confira primeiro o que cada linha representa depois do relacionamento. A tabela de detalhe abaixo conta primeiro por inquilino e ID do fato e só então se relaciona à tabela de fatos, para que o valor de cada fato seja contado uma única vez.

```sql
SELECT f.group_key, SUM(f.amount) AS total, SUM(COALESCE(x.line_count, 0)) AS line_count
FROM fact_table f
LEFT JOIN (
    SELECT tenant_key, fact_id, COUNT(*) AS line_count
    FROM line_table
    GROUP BY tenant_key, fact_id
) x ON f.tenant_key = x.tenant_key AND f.id = x.fact_id
GROUP BY f.group_key
```

Se o detalhe servir só para saber se existe linha correspondente, use EXISTS. Fatos diferentes podem ter o mesmo valor; use a chave do fato para distingui-los. Relacionamento muitos-para-muitos exige confirmar antes a granularidade estatística ou a forma de rateio da métrica.
