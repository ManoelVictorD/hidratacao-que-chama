# Dicionario de dados: Hidratação que Chama

| Campo | Tipo | Origem | Observacao |
|---|---|---|---|
| temperatura | numero | formulario da pessoa | Temperatura máxima prevista hoje (°C) |
| copos | numero | formulario da pessoa | Copos de água confirmados até agora |
| checagens | numero | formulario da pessoa | Checagens respondidas hoje |
| checagensTotal | numero | formulario da pessoa | Checagens programadas para hoje |
| ultimaResposta | numero | formulario da pessoa | Horas desde a última resposta |
| contatos | numero | formulario da pessoa | Contatos na fila de escalonamento |
| sinais | select | formulario da pessoa | Algum sinal de mal-estar relatado? |
| casa | select | formulario da pessoa | A casa está preparada para o calor? |

| Saida | Tipo | Observacao |
|---|---|---|
| veredito | texto | identificador estável do resultado |
| rótulo | texto | veredito em linguagem comum |
| sinais | lista | nível, título, detalhe, fonte e data por regra |
| listaConferencia | lista | itens para conferir antes de agir |
| textoPronto | texto | mensagem pronta para copiar |
| roteiro | lista | passos em ordem |
| alertas | lista | limites honestos da ferramenta |

Dado salvo fica só no aparelho, em JSON exportavel pela propria pessoa.
