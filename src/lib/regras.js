// regras.js - regras de negócio puras do Hidratação que Chama.
// Sem DOM, sem rede, sem relógio escondido: a data de referência entra
// como parâmetro é o mesmo caso sempre produz o mesmo veredito.

import { CAMPOS, OPCOES, REGRAS } from './dados.js';

export function formatarData(iso) {
  if (typeof iso !== 'string') return 'data não informada';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${m[3]}/${m[2]}/${m[1]}`;
}

export function validarEntrada(entrada) {
  const erros = [];
  if (!entrada || typeof entrada !== 'object' || Array.isArray(entrada)) {
    return ['Preencha o formulario para ver o resultado.'];
  }
  for (const campo of CAMPOS) {
    const valor = entrada[campo.id];
    if (campo.tipo === 'select') {
      if (!OPCOES[campo.id].includes(valor)) {
        if (campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'numero') {
      const numero = Number(valor);
      if (valor === '' || valor == null || !Number.isFinite(numero) || numero < 0 || numero > 100000000) {
        if (campo.obrigatorio) erros.push(`Informe um número válido: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'checkbox') {
      if (typeof valor !== 'boolean' && campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
    }
  }
  return erros;
}

function sinal(nivel, titulo, detalhe, regra) {
  const fonte = REGRAS[regra];
  return { nivel, titulo, detalhe, regra, fonte: fonte.fonte, dataFonte: fonte.dataFonte };
}

function finalizar(veredito, rotulo, sinais, extra) {
  const contar = (nivel) => sinais.filter((s) => s.nivel === nivel).length;
  return {
    ok: true,
    veredito,
    rotulo,
    sinais,
    graves: contar('grave'),
    atencoes: contar('atencao'),
    impeditivos: contar('impeditivo'),
    cumpridos: contar('ok'),
    pontuacao: extra.pontuacao ?? null,
    listaConferencia: extra.listaConferencia,
    textoPronto: extra.textoPronto,
    roteiro: extra.roteiro,
    alertas: extra.alertas,
  };
}

export function avaliar(entrada, hojeISO) {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  void hojeISO;

  const sinais = [];
  const temp = Number(entrada.temperatura);
  const metaCopos = temp >= 35 ? 8 : temp >= 30 ? 6 : 5;
  const faltamCopos = Math.max(0, metaCopos - Number(entrada.copos));
  const atraso = Number(entrada.ultimaResposta);
  if (entrada.sinais === 'confusao' || entrada.sinais === 'desmaio') sinais.push(sinal('grave', 'Sinal de emergência, não de agenda', 'Confusão, desmaio ou falta de resposta em calor extremo pede SAMU 192 agora. Automação nenhuma substitui socorro.', 'emergencia'));
  else if (entrada.sinais !== 'nenhum') sinais.push(sinal('grave', 'Mal-estar relatado pede presença', 'Tontura, fraqueza ou quase sem urinar em onda de calor são sinais de desidratação em curso. Presença física e avaliação de saúde hoje, não amanhã.', 'emergencia'));
  if (temp >= 35) sinais.push(sinal('grave', `Calor extremo hoje: ${temp} °C`, 'No aviso de grande perigo, a casa esquenta por dentro mesmo com janela fechada. Água ao alcance, banho morno e ambiente mais fresco da casa entram no roteiro.', 'inmet'));
  else if (temp >= 30) sinais.push(sinal('atencao', `Dia quente: ${temp} °C`, 'Acima de 30 °C a checagem programada precisa de intervalo menor e meta de água maior.', 'inmet'));
  if (faltamCopos > 0) sinais.push(sinal('atencao', `Faltam ${faltamCopos} copo(s) para a meta declarada`, `Meta de ${metaCopos} copos para o calor de hoje, parâmetro da família registrado aqui. Oferecer água mesmo sem sede: a sede diminui com a idade e chega atrasada.`, 'hidratacao'));
  else sinais.push(sinal('ok', 'Meta de água do dia cumprida', 'Copos confirmados atingem a meta declarada para o calor de hoje. Mantenha a garrafa visível e cheia.', 'hidratacao'));
  if (atraso >= 4) sinais.push(sinal('grave', `${atraso} hora(s) sem resposta`, 'Silêncio longo em dia de calor extremo aciona o escalonamento: próximo contato da fila liga, depois visita, depois serviço de emergência conforme o roteiro combinado.', 'emergencia'));
  else if (atraso >= 2) sinais.push(sinal('atencao', `${atraso} hora(s) desde a última resposta`, 'A próxima checagem não pode falhar. Se falhar, o escalonamento começa sem esperar o fim do dia.', 'inmet'));
  if (Number(entrada.contatos) === 0) sinais.push(sinal('grave', 'Fila de escalonamento vazia', 'Sem contato cadastrado, a automação só registra o silêncio. Cadastre pelo menos duas pessoas em ordem, com chave ou acesso combinado.', 'emergencia'));
  if (entrada.casa !== 'preparada') sinais.push(sinal('atencao', 'Casa ainda não preparada', 'Janela com cortina no sol da tarde, ventilador testado e água ao alcance da cama e do sofá são o preparo mínimo do dia.', 'inmet'));
  const emergencia = entrada.sinais === 'confusao' || entrada.sinais === 'desmaio';
  const veredito = emergencia ? 'emergencia-192' : (atraso >= 4 || entrada.sinais !== 'nenhum' || Number(entrada.contatos) === 0) ? 'escalar-agora' : (faltamCopos > 2 || temp >= 35) ? 'reforcar-hoje' : 'rotina-segura';
  const rotulo = veredito === 'emergencia-192' ? 'EMERGÊNCIA: LIGUE 192' : veredito === 'escalar-agora' ? 'ESCALAR AGORA PARA A FAMÍLIA' : veredito === 'reforcar-hoje' ? 'REFORÇAR ÁGUA E CHECAGEM HOJE' : 'ROTINA SEGURA, SIGA O DIA';
  return finalizar(veredito, rotulo, sinais, {
    pontuacao: Math.min(100, Math.round(Math.max(0, temp - 28) * 4 + atraso * 8 + faltamCopos * 5)),
    listaConferencia: ['Garrafa de água cheia e visível, com copo ao lado', 'Checagens do dia programadas com horário combinado', 'Fila de contatos em ordem, com telefone testado', 'Vizinho com chave e instrução escrita', 'Remédios e documentos em lugar conhecido da família', 'Número do SAMU 192 e do posto de saúde na geladeira'],
    textoPronto: `Checagem de calor de hoje: ${entrada.copos} copo(s) de água confirmados, ${entrada.checagens} de ${entrada.checagensTotal} checagens respondidas, última resposta há ${atraso} hora(s), máxima de ${temp} °C. Precisamos de presença ou ligação agora conforme o roteiro combinado.`,
    roteiro: ['Programe as checagens do dia nos horários combinados e registre cada confirmação aqui.', 'Sem resposta no prazo combinado, o próximo contato da fila é acionado, sem esperar o fim do dia.', 'Mal-estar relatado vira presença física no mesmo dia.', 'Confusão ou desmaio é SAMU 192, fora de qualquer agenda.'],
    alertas: ['Automação local de apoio à família. Não grava conversa, não envia dado de saúde para nuvem e não substitui presença nem atendimento médico.', 'A meta de copos é parâmetro declarado da família. Restrição médica de líquido manda mais que esta tela.'],
  });

}
