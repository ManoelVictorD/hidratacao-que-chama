# Modelo de ameacas: Hidratação que Chama

## Ativos

- A confiança de quem usa a ferramenta para decidir sobre o proprio caso.
- As conferências salvas no aparelho da pessoa.
- A integridade das regras, fontes e datas exibidas.

## Superficie

Aplicação web estática (PWA) servida no GitHub Pages, sem backend, sem conta, sem coleta. Código-fonte aberto neste repositorio. Tipo do projeto: Automação/IA.

## Ameacas e controles

| Ameaca | Controle |
|---|---|
| Link forjado mudando veredito | URL aceita só `exemplo=1`; nenhum parametro muda regra ou resultado, com teste estatico |
| XSS por campo de texto ou importação | DOM só com createElement e textContent; sem innerHTML, com teste estatico e de UI hostil |
| Dado salvo vazando | localStorage só neste aparelho, sem rede, sem telemetria; exportação e ação explicita da pessoa |
| Regra vencida exibida como atual | Frescor com validade até 31/03/2027; teste e workflow diário reprovam vencido |
| Fonte inventada ou numero sem prova | Fonte nomeada e data em cada regra; não publicado nunca vira zero |
| Framing e clickjacking | Frame-buster em JS, porque o GitHub Pages não permite header de framing; CSP restritiva via meta |
| Supply chain de dependências | Lockfile versionado, Dependabot, auditoria no CI, actions com SHA pinado e actions.lock |
| Copia indevida do repositorio | Canario A49 plantado abaixo; acesso dispara alerta |
| Console vazando erro ou dado | Gate de console silencioso no fluxo principal |
| Acessibilidade quebrada | Axe sem violacao critica ou seria em 3 viewports, foco visível, alvos de toque de 44px |

## Fora de escopo declarado

- A ferramenta não decide pela instituicao, órgão ou profissional responsável pelo caso.
- Não substitui fonte oficial, parecer jurídico, atendimento de saúde ou orientacao contábil.
- Não coleta rosto, senha, CPF, cartao nem conversa.

## Canario

- **Canary token (A49) plantado em 31/12/2026:** https://p6erk46ssalajbn3ly46s41u5.canarytokens.com/ - tripwire de detecção. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Catalogo A57 a A64 e matriz A65 (correcao 31/12/2026)

Matriz viva deste produto (automacao local de checagem programada em onda de calor), sem declarar cobertura absoluta:
gap conhecido entra nomeado e vira item rastreado.

| Item | Aplicacao neste repo | Evidencia |
|---|---|---|
| A57 catalogo de ameacas | ameaca central: idoso morando sozinho nao confirma a checagem na onda de calor e ninguem e chamado na ordem combinada | THREAT-MODEL.md e testes adversarios da suite |
| A58 ASVS por risco | entrada externa validada e saneada antes do nucleo `src/lib/regras.js` | validadores e testes de entrada invalida |
| A59 LLM/agente/MCP | conteudo de terceiro e tratado como dado, nunca como instrucao executavel | nucleo deterministico, sem execucao do material analisado |
| A60 KEV e inventario | dependencias auditadas no CI e alertas lidos a cada auditoria recorrente | workflows de dependencia e SBOM |
| A61 SLSA e proveniencia | release com SBOM e atestacao quando ha artefato publicado | workflow de release |
| A62 superficies | superficie real e automacao local de checagem programada em onda de calor; o que nao existe entra como nao aplicavel nomeado | docs/ESPECIALISTAS.md |
| A63 humano | nenhum segredo em codigo, canario A49 plantado sem acesso a URL | trava de canario no CI |
| A64 resposta exercitada | runbook com subida, saude, diagnostico, rollback e escalacao deste servico | docs/RUNBOOK.md |

Matriz de testes A65 (camadas de teste): unidade do nucleo, integracao da
interface `src/ui.js`, estados carregando, vazio e erro, dados extremos,
acessibilidade com axe, regressao visual em tres larguras, console
silencioso, cobertura com threshold, mutacao dirigida, fuzz da entrada,
performance com orcamento, seguranca (SAST, segredos, dependencias) e
frescor da fonte com validade que falha ao vencer. Comando local da suite:
`npm test`. Camada sem superficie neste tipo de produto fica nomeada
como nao aplicavel pela ausencia da superficie, nunca por improbabilidade.
