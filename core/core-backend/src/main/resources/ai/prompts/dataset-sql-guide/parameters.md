<!-- Idioma: responda sempre em português do Brasil (pt-BR). Não use chinês. Preserve identificadores, SQL, fórmulas e nomes técnicos. -->

## Valor de filtro enviado pelo painel

Quando o painel enviar a conta, coloque a coluna já conferida à esquerda do comparador e, à direita, o nome de parâmetro indicado pelo autor. Se precisar nomear, use um nome independente, como account. Ao criar a condição de filtro, escreva a condição completa em um único bloco de uma linha.

```sql
SELECT u.account FROM users u
WHERE $DE_PARAM{u.account = $[account]}
```

Cada condição opcional fica em um bloco separado. Na execução comum, um bloco sem entrada é tratado como verdadeiro. Se as condições forem ligadas por OR, um único bloco sem valor pode tornar verdadeiro o grupo inteiro.

Valor fixo é comparado diretamente. Quando o painel envia valor dinâmico, preserve o placeholder. A pré-visualização do assistente segue a "configuração de parâmetros" do editor: usa o valor padrão quando existir e, se faltar valor, pula a condição correspondente.

## Alterar parâmetro existente

Reutilize em sqlBasis os nomes de parâmetro relacionados, para aproveitar a configuração já existente. Se o rascunho já usar parâmetro antigo de painel, o parâmetro novo segue a mesma escrita; variáveis de sistema entram direto na condição de comparação.

```sql
SELECT u.account FROM users u
WHERE u.account = ${account}
```

## Usar a identidade atual ou variável de sistema personalizada

Por exemplo, em "consultar as informações da conta conectada", compare a coluna que realmente armazena a conta de login com a variável de sistema da conta. Se systemVariableNames contiver o nome de exibição "账号", pode escrever

```sql
SELECT u.account FROM users u
WHERE $DE_PARAM{u.account = $f2cde[账号]}
```

As demais variáveis de sistema também usam o nome de exibição exato em systemVariableNames. Se não houver item correspondente, peça ao autor para confirmar o nome mostrado no editor. O editor mapeia o nome de exibição para o identificador de execução; o valor da variável é resolvido pelo DataEase em tempo de execução.
