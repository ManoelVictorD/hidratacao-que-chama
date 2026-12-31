# Hidratação que Chama

Automação local de checagem programada para idoso morando sozinho na onda de calor: confirmação simples, escalonamento para contatos em ordem quando não responde, registro do dia e roteiro de calor extremo, sem gravar conversa nem enviar dado de saúde para nuvem. Caso fonte: aviso do INMET de onda de calor grande perigo para 2.237 municípios de 23 a 28/12/2026.

**Usar agora:** https://manoelvictord.github.io/hidratacao-que-chama/

## A dor

Entre 23 e 28/12 o aviso é de grande perigo em 2.237 municípios e ninguém sabe se ele bebeu água, fechou a janela ou passou mal.

O INMET emitiu aviso de onda de calor com grau grande perigo válido de 23/12 09:00 a 28/12 23:59 para 2.237 municípios de 17 estados, com temperatura 5 °C acima da média por mais de 5 dias (INMET, aviso publicado em 22/12/2026).

## Como funciona

1. Conte o caso no formulario. Tudo roda neste aparelho, sem cadastro e sem enviar dado para servidor.
2. O resultado sai regra por regra, cada uma com fonte nomeada e data de conferência.
3. Você recebe lista de conferência, texto pronto para usar e roteiro passo a passo.
4. Salve conferências neste aparelho, exporte e importe em JSON, imprima ou copie o resumo.
5. A secao Explorar aprofunda o tema do tipo Automação/IA com a lógica pura testada deste repositorio.

Nunca pede senha, CPF ou cartao. Ferramenta educativa, sem vínculo com órgão público ou empresa citada. A decisão final e sempre de quem responde pelo caso, com a fonte oficial conferida.

## Fontes e validade

Regras conferidas em 31/12/2026, válidas até 31/03/2027. O teste de frescor reprova depois dessa data até as fontes serem reconferidas. Número que a fonte não pública aparece como não publicado, nunca como zero inventado.

- INMET, aviso publicado em 22/12/2026: onda de calor de grande perigo de 23/12 09:00 a 28/12 23:59 para 2.237 municípios de 17 estados, temperatura 5 °C acima da média por mais de 5 dias (conferido em 2026-12-22).
- Orientação de saúde para onda de calor: oferecer água ao longo do dia mesmo sem sede, porque a sensação de sede diminui com a idade; a meta de copos desta ferramenta é parâmetro declarado da família, não prescrição médica (conferido em 2026-12-22).
- Orientação de primeiros socorros em calor extremo: confusão, desmaio ou pele muito quente e seca são sinais de emergência e pedem SAMU 192, sem esperar a próxima checagem programada (conferido em 2026-12-22).

## Rodar localmente

```bash
npm ci --ignore-scripts
npm run dev
npm test
npm run test:coverage
npm run build
```

Gates do nascimento: lint, design-lint, knip, links, typecheck, testes com coverage, fuzz, gate visual com console silencioso, axe, regressão visual em 3 viewports e orçamento de performance. Workflows de CI, Pages, frescor, secret scan, Scorecard, ZAP e canario rodam no GitHub Actions.

## Estrutura

- `src/lib/dados.js`: fatos, fontes, campos e validade.
- `src/lib/regras.js`: regras de negocio puras e deterministicas.
- `src/lib/extra.js`: lógica pura da secao Explorar.
- `src/ui.js` e `src/extra-ui.js`: DOM só com createElement e textContent, sem innerHTML.
- `src/lib/store.js`: conferências salvas só no aparelho.
- `tests/`: regras, store, validators, UI, estática, frescor, extra, especialistas e qualidade.
- `docs/`: produto, design, arquitetura, matriz de testes, ameacas e operação.

## Segurança e privacidade

- Sem rede com dado do usuário, sem telemetria, sem conta.
- CSP restritiva, frame-buster, service worker só do shell.
- Entrada hostil vira texto ou erro legível, nunca marcacao nem excecao.
- **Canary token (A49) plantado em 31/12/2026:** https://p6erk46ssalajbn3ly46s41u5.canarytokens.com/ - tripwire de detecção de cópia indevida do repositorio. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Licença

MIT. Veja `LICENSE`.
