# Especialistas: Hidratação que Chama

Passadas de especialistas aplicadas no nascimento, com evidência executavel:

- ESP-01 a ESP-07: selo de contagem, persistencia, sync periodico, camadas de cascata, foco e movimento reduzido, testados em `tests/esp01-07-2026-12-24.test.js` adaptado ao produto.
- ESP-16: teclado em uso, ordem de tabulacao e foco visível, `scripts/teclado-check.mjs`.
- ESP-17: lint real e format check reprovando de verdade.
- Qualidade A132: inventário de endpoints e contrato de dados em `tests/a132-qualidade.test.js`.
- Design A160: design-lint com ratchet de tokens.
- Segurança: CSP, sem innerHTML, entrada saneada, canario A49, secret scan e SAST no CI.
- Acessibilidade: axe em 3 viewports, alvos de 44px, contraste conferido.
- Dados: fonte e data por regra, frescor com validade, não publicado nunca zero.

## Arsenal aplicado (referência, decisão, evidência)

Ordem de Manoel em 31/12/2026: arsenal é para aplicar, não para colecionar.
Referências de ~/workspace/referencias-github-arsenal.md e da fila A108 da
varredura de 31/12/2026, com a decisão que cada uma sustentou neste produto.

- **ActivityWatch/activitywatch (A108, local-first)**
  - Decisão: Checagem e registro do dia locais, sem enviar dado de saúde para nuvem.
  - Evidência: src/lib/store.js e agenda em src/lib/extra.js.
- **n8n-io/n8n (arsenal, Automação)**
  - Decisão: Escalonamento como fluxo ordenado com confirmação em cada etapa.
  - Evidência: src/lib/extra.js com ordem de escalonamento e registro do dia.
- **heroui-inc/heroui-native (A108, acessibilidade)**
  - Decisão: Alvo grande, foco visível e confirmação simples para idoso.
  - Evidência: src/styles.css com alvos de 44px e foco visível; gate axe no CI.

## Vereditos ESP-01 a ESP-21 (correcao 31/12/2026)

Referencia, decisao e evidencia por disciplina, amarrados a arvore publicada e ao CI do HEAD. N/A somente por superficie inexistente nomeada.

| Especialista | Disciplina | Veredito | Evidencia ou motivo |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | dor e recorte declarados: idoso morando sozinho nao confirma a checagem na onda de calor e ninguem e chamado na ordem combinada |
| ESP-02 | Arquitetura de software | PASSA | nucleo puro em `src/lib/regras.js`, interface fina em `src/ui.js`, contrato unico |
| ESP-03 | UX, UI e design system | PASSA | identidade de cartao de geladeira de familia, laranja de calor, azul de agua e relogio de checagens, tokens versionados, docs/DESIGN.md |
| ESP-04 | Front-end | PASSA | renderizacao sem innerHTML de dado externo, CSP fechada, foco visivel e alvos de 44 px |
| ESP-05 | Back-end e API | PASSA | validacao e recusa no nucleo `src/lib/regras.js`, erro legivel sem vazar detalhe interno |
| ESP-06 | Dados e BI | PASSA | fonte com data e validade, numero nao publicado nunca vira zero inventado, frescor que falha ao vencer |
| ESP-07 | Mobile e PWA | PASSA | responsivo de 320 a 1920 px, manifesto e capturas de celular no gate visual |
| ESP-08 | Desktop | N/A | sem aplicativo desktop empacotado: superficie inexistente, PWA no aparelho da familia cobre o uso |
| ESP-09 | IoT e embarcados | N/A | sem firmware nem hardware: superficie inexistente |
| ESP-10 | Cloud, DevOps e SRE | PASSA | workflows por SHA com actions.lock, Pages, uptime, SLO numerico e rollback com drill |
| ESP-11 | Seguranca ofensiva | PASSA | fuzz da entrada, canario A49 plantado sem acesso, material de terceiro nunca executado |
| ESP-12 | Seguranca defensiva e AppSec | PASSA | THREAT-MODEL.md, CodeQL, segredos, dependencias e ZAP baseline no CI |
| ESP-13 | Privacidade, LGPD e governanca de IA Aplicada | PASSA | sem coleta alem do necessario, PRIVACY.md, dado do usuario nao sai sem acao dele |
| ESP-14 | QA e testes | PASSA | unidade, integracao, estados, cobertura com threshold, mutacao, fuzz e regressao visual |
| ESP-15 | Performance | PASSA | orcamento de peso medido em script proprio, abaixo do teto declarado |
| ESP-16 | Acessibilidade | PASSA | axe sem critical nem serious, contraste AA, forced-colors, movimento reduzido e skip link |
| ESP-17 | Codigo limpo e higiene | PASSA | lint e typecheck no CI, sem travessao visivel e sem TODO orfao |
| ESP-18 | Documentacao e DX | PASSA | README com exemplo, SECURITY.md, CHANGELOG.md, CONTRIBUTING.md e runbook de operacao |
| ESP-19 | Release e supply chain | PASSA | SBOM CycloneDX, actions por SHA, atestacao e Dependabot por ecossistema presente |
| ESP-20 | Observabilidade e incidente | PASSA | uptime do Pages, security.txt, issue de alerta, rollback e escalacao no runbook |
| ESP-21 | Dados, ML e IA Aplicada | PASSA | regras deterministicas sobre a fonte declarada, sem modelo opaco decidindo sozinho |
