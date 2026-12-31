// extra.js - lógica pura da automação de checagem.
// Agenda do dia, confirmacao e escalonamento em ordem, sem rede e
// sem gravar conversa: só horário, resposta sim ou não e contato.

export function agendaDoDia(temperaturaMaxima) {
  if (temperaturaMaxima >= 38) return ['07:00', '10:00', '13:00', '16:00', '19:00', '21:00'];
  if (temperaturaMaxima >= 35) return ['07:00', '11:00', '15:00', '19:00'];
  if (temperaturaMaxima >= 30) return ['08:00', '14:00', '19:00'];
  return ['09:00', '19:00'];
}

export function proximaAcao({ agoraHora, agenda, respondidas, contatos, prazoHoras = 2 }) {
  const pendentes = agenda.filter((horario) => !respondidas.includes(horario));
  const vencidas = pendentes.filter((horario) => {
    const hora = Number(horario.slice(0, 2));
    return agoraHora - hora >= prazoHoras;
  });
  if (vencidas.length && contatos.length) {
    return { acao: 'escalar', contato: contatos[0], horario: vencidas[0],
      motivo: `checagem das ${vencidas[0]} sem resposta além do prazo combinado` };
  }
  if (vencidas.length) {
    return { acao: 'sem-contato', horario: vencidas[0],
      motivo: 'checagem vencida e fila de contatos vazia' };
  }
  const proxima = pendentes[0];
  if (proxima) return { acao: 'aguardar', horario: proxima, motivo: 'próxima checagem programada' };
  return { acao: 'dia-concluido', motivo: 'todas as checagens respondidas' };
}

export function registroDoDia(agenda, respondidas, copos) {
  return {
    checagens: agenda.length,
    respondidas: respondidas.length,
    copos,
    completo: respondidas.length === agenda.length,
  };
}
