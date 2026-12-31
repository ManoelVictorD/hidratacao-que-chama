// dados.js - fatos, fontes, campos e validade do Hidratação que Chama.
// Cada regra carrega fonte e data. O campo validoAte é a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: aparece como não publicado ou não entra.

export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};

export const PRODUTO = {
  repo: 'hidratacao-que-chama',
  nome: "Hidratação que Chama",
  tipo: "Automação/IA",
};

export const REGRAS = {
  "inmet": {
    "fonte": "INMET, aviso publicado em 22/12/2026: onda de calor de grande perigo de 23/12 09:00 a 28/12 23:59 para 2.237 municípios de 17 estados, temperatura 5 °C acima da média por mais de 5 dias",
    "dataFonte": "2026-12-22"
  },
  "hidratacao": {
    "fonte": "Orientação de saúde para onda de calor: oferecer água ao longo do dia mesmo sem sede, porque a sensação de sede diminui com a idade; a meta de copos desta ferramenta é parâmetro declarado da família, não prescrição médica",
    "dataFonte": "2026-12-22"
  },
  "emergencia": {
    "fonte": "Orientação de primeiros socorros em calor extremo: confusão, desmaio ou pele muito quente e seca são sinais de emergência e pedem SAMU 192, sem esperar a próxima checagem programada",
    "dataFonte": "2026-12-22"
  }
};

export const CAMPOS = [
  {
    "id": "temperatura",
    "rotulo": "Temperatura máxima prevista hoje (°C)",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "copos",
    "rotulo": "Copos de água confirmados até agora",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "checagens",
    "rotulo": "Checagens respondidas hoje",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "checagensTotal",
    "rotulo": "Checagens programadas para hoje",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "ultimaResposta",
    "rotulo": "Horas desde a última resposta",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "contatos",
    "rotulo": "Contatos na fila de escalonamento",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "sinais",
    "rotulo": "Algum sinal de mal-estar relatado?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "casa",
    "rotulo": "A casa está preparada para o calor?",
    "tipo": "select",
    "obrigatorio": true
  }
];

export const OPCOES = {
  "sinais": [
    "nenhum",
    "tontura",
    "confusao",
    "sem-urina",
    "desmaio"
  ],
  "casa": [
    "preparada",
    "parcial",
    "nao"
  ]
};

export const ROTULOS_OPCAO = {
  "sinais": {
    "nenhum": "Nenhum",
    "tontura": "Tontura ou fraqueza",
    "confusao": "Confusão ou fala estranha",
    "sem-urina": "Quase sem urinar",
    "desmaio": "Desmaio ou não responde"
  },
  "casa": {
    "preparada": "Janela, ventilador e água ao alcance",
    "parcial": "Parte disso",
    "nao": "Não está"
  }
};

export const EXEMPLO = {
  "temperatura": 39,
  "copos": 2,
  "checagens": 1,
  "checagensTotal": 4,
  "ultimaResposta": 5,
  "contatos": 3,
  "sinais": "tontura",
  "casa": "parcial"
};
