// automacao.mjs - CLI local da agenda de checagem.
// Uso: node scripts/automacao.mjs 39 15 07:00
// Temperatura maxima, hora atual e checagens respondidas separadas
// por virgula. Imprime agenda e proxima acao, sem rede.

import { agendaDoDia, proximaAcao } from '../src/lib/extra.js';

const temperatura = Number(process.argv[2] ?? 39);
const agoraHora = Number(process.argv[3] ?? 15);
const respondidas = (process.argv[4] ?? '').split(',').filter(Boolean);
const agenda = agendaDoDia(temperatura);
const acao = proximaAcao({
  agoraHora,
  agenda,
  respondidas,
  contatos: ['primeiro contato da familia', 'vizinho com chave'],
});
console.log(JSON.stringify({ temperatura, agenda, respondidas, acao }, null, 2));
