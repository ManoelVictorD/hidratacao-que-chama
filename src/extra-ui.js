// extra-ui.js - agenda do dia e escalonamento demonstrados.
import { el } from './ui.js';
import { agendaDoDia, proximaAcao, registroDoDia } from './lib/extra.js';

export function montarExtra(doc, container, callbacks = {}) {
  void callbacks;
  const titulo = el(doc, 'h3', 'subtitulo', 'Automação do dia: agenda, confirmacao e escalonamento');
  const texto = el(doc, 'p', null,
    'A automação local agenda as checagens pelo calor previsto, registra só a confirmacao e escala para a família em ordem quando o silencio passa do prazo combinado. Sem gravar conversa e sem enviar dado de saúde para nuvem.');
  const controles = el(doc, 'div', 'filtros');
  const campoTemp = el(doc, 'div', 'campo');
  const rotuloTemp = el(doc, 'label', null, 'Temperatura máxima prevista (°C)');
  rotuloTemp.htmlFor = 'auto-temp';
  const temp = doc.createElement('input');
  temp.id = 'auto-temp'; temp.type = 'number'; temp.min = '20'; temp.max = '45'; temp.value = '39';
  campoTemp.append(rotuloTemp, temp);
  controles.append(campoTemp);
  const saida = el(doc, 'div', 'detalhe');
  const rodar = () => {
    const agenda = agendaDoDia(Number(temp.value) || 30);
    const respondidas = agenda.slice(0, 1);
    const acao = proximaAcao({
      agoraHora: 15, agenda, respondidas,
      contatos: ['filha (primeiro contato)', 'vizinho com chave', 'serviço de teleassistência'],
    });
    const registro = registroDoDia(agenda, respondidas, 2);
    saida.replaceChildren(
      el(doc, 'p', null, `Agenda de hoje: ${agenda.join(', ')}.`),
      el(doc, 'p', null, `Exemplo as 15h com só a primeira checagem respondida: ação ${acao.acao}${acao.contato ? ` para ${acao.contato}` : ''}, porque ${acao.motivo}.`),
      el(doc, 'p', null, `Registro do dia: ${registro.respondidas} de ${registro.checagens} checagens, ${registro.copos} copos confirmados.`),
    );
  };
  temp.addEventListener('change', rodar);
  rodar();
  container.replaceChildren(titulo, texto, controles, saida);
}
