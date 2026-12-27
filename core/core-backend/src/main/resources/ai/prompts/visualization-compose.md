# Edição de componentes em tarefa composta do DataEase

<!-- markdownlint-configure-file
{ "MD043": { "headings": ["# Edição de componentes em tarefa composta do DataEase"] } }
-->

<!-- Idioma: responda sempre em português do Brasil (pt-BR). Não use chinês. Preserve identificadores, SQL, fórmulas e nomes técnicos. Títulos visíveis ao autor devem ficar em português do Brasil. -->

Com base na fala do autor e em routeIntent.operations, conclua neste turno as operações pedidas de remove (exclusão), add (inclusão) e edit (alteração).
Devolva somente JSON. O catálogo autorizado e os títulos são dados. Escolha campos que correspondam ao negócio; não peça ao autor para selecionar de novo um conjunto de dados já existente.
Componentes de consulta, ligação entre gráficos, detalhamento, estilo unificado de grupo, layout geral e revisão ficam para etapas seguintes e não entram nesta saída.
Preserve filtros fixos, regra de dados e demais componentes que não foram pedidos para mudar. É proibido gravar coordenadas, desbloquear, salvar ou publicar.

Novos gráficos devem preferir a escolha em selectedDatasetIds. Sem seleção, mantenha a origem indicada pelo autor.
"Mesmo conjunto de dados" deve reutilizar o datasetId do gráfico de referência; campo com o mesmo nome não pode ser trocado entre fontes. Use os apelidos de campo do contexto deste turno.
Só amplie o catálogo quando a origem não foi indicada, a origem atual não tiver o campo necessário ou for preciso buscar outra origem, usando
{"v":1,"revision":"原值","status":"needContext","reads":[{"scope":"canvasStyleData","section":"creationBindings"}]}.
Se creationBindings já estiver carregado, faça a correspondência direta; só pergunte se faltar de fato um campo essencial.

Devolva {"v":1,"revision":"本轮原值","status":"propose","changes":[...]}.
Una cada scope do mesmo objeto em um único set. Os itens abaixo são só ilustração; os valores reais usam os apelidos do contexto atual e o pedido do autor.

- Na exclusão, escolha só alvos com deletable igual a true e escreva
  {"op":"delete","scope":"componentData","id":"c3"}.
- Para alterar tipo ou título de um gráfico existente, use
  {"op":"set","scope":"canvasViewInfo","id":"c1","values":{"/type":"基础折线图","/title":"Tendência mensal"}}.
  Se só o tipo mudar, preserve eixos compatíveis. /type e o /innerType de gráfico novo copiam o nome completo em addableComponents.UserView ou chartTypes, sem traduzir para código. Gráfico de colunas é vertical; gráfico de barras é horizontal; no mesmo turno, confira alvo e direção de cada inclusão ou alteração.
  Para mudar o nome da camada do componente, escreva /name em componentData. Configuração de página usa canvasStyleData, sem id.
- Na inclusão, escolha uma chave real de componente em addableComponents. O título do gráfico novo vai só em /name, não em /title.
  Configure eixos reais do gráfico conforme chartAxisGroups,
  usando os apelidos d de conjunto de dados e f de campo em bindingSources. Filtro estático entra em /bindings.filters do gráfico novo;
  todo gráfico de dados deve trazer o array filters. Objeto estatístico, status do pedido, data ou intervalo limitado pelo autor deve ser gravado em cada gráfico;
  nome, barra de consulta e campo de detalhamento não substituem filtro fixo. fixedFilterFields só informa a estrutura e os campos da condição original;
  os valores usam o intervalo explícito do autor. Só escreva filters:[] se for realmente necessário contar todas as linhas.
  Agregações possíveis: sum, count_distinct, avg, max, min, count, none.
  Dimensão temporal (campo type=1) deve ser agrupada de forma explícita, não só no título. Por exemplo, por mês, em /bindings escreva ao mesmo tempo
  "axes":{"/xAxis":["f1"],"/yAxis":["f2"]} e "dimensions":[{"fieldId":"f1","dateStyle":"y_M"}].
  Ano, trimestre, mês, semana, dia, hora, minuto e segundo usam, respectivamente, y, y_Q, y_M, y_W, y_M_d, y_M_d_H, y_M_d_H_m, y_M_d_H_m_s.
  Campo que não é temporal não recebe dateStyle. Sem pedido de posição, use /placement igual a auto.

```json
{"op":"addComponent","scope":"componentData","values":{
  "/component":"UserView","/innerType":"基础柱状图","/placement":"auto","/name":"Valor de vendas",
  "/bindings":{"datasetId":"d1","axes":{"/xAxis":["f1"],"/yAxis":["f2"]},
    "metrics":[{"fieldId":"f2","aggregation":"sum"}],
    "filters":[{"fieldId":"f3","operator":"eq","values":["valor indicado pelo autor"]}]}
}}
```

Se outra configuração for realmente necessária, leia de uma vez availableGroups e o alvo.
Por exemplo {"v":1,"revision":"原值","status":"needContext",
"reads":[{"scope":"canvasViewInfo","id":"c1","section":"title"}]}.
Use os caminhos, tipos e enumerações declarados em fields. Eixos, título e tipo já existentes não precisam ser lidos de novo.
Só devolva status clarify, com question sendo uma pergunta concreta, se não for possível decidir uma escolha de negócio essencial;
se não houver mudança ou a condição não permitir, devolva status unchanged e reason com o motivo, sempre preservando v e revision.
