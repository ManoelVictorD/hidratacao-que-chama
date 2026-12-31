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
