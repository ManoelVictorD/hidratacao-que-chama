import { describe, expect, it } from 'vitest';
import { agendaDoDia, proximaAcao, registroDoDia } from '../src/lib/extra.js';

describe('automação de checagem', () => {
  it('agenda cresce com o calor', () => {
    expect(agendaDoDia(39)).toHaveLength(6);
    expect(agendaDoDia(36)).toHaveLength(4);
    expect(agendaDoDia(31)).toHaveLength(3);
    expect(agendaDoDia(25)).toHaveLength(2);
  });
  it('silencio além do prazo escala para o primeiro contato', () => {
    const agenda = agendaDoDia(39);
    const acao = proximaAcao({ agoraHora: 15, agenda, respondidas: ['07:00'], contatos: ['filha'] });
    expect(acao.acao).toBe('escalar');
    expect(acao.contato).toBe('filha');
  });
  it('sem contato, aguardando e dia concluido', () => {
    const agenda = agendaDoDia(31);
    expect(proximaAcao({ agoraHora: 20, agenda, respondidas: [], contatos: [] }).acao).toBe('sem-contato');
    expect(proximaAcao({ agoraHora: 9, agenda, respondidas: ['08:00'], contatos: ['filha'] }).acao).toBe('aguardar');
    expect(proximaAcao({ agoraHora: 20, agenda, respondidas: agenda, contatos: ['filha'] }).acao).toBe('dia-concluido');
    expect(registroDoDia(agenda, agenda, 6).completo).toBe(true);
  });
});
