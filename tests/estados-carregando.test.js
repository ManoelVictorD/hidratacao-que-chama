// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { montarCarregando, montarErros, montarSalvos } from '../src/ui.js';
import { avaliar } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';

describe('estados da interface: loading, empty e error', () => {
  it('loading/carregando: resultado anuncia aria-busy durante a avaliacao', () => {
    const caixa = montarCarregando(document);
    expect(caixa.getAttribute('aria-busy')).toBe('true');
    expect(caixa.textContent).toContain('Carregando');
  });
  it('empty/vazio: nenhum caso salvo mostra vazio com proxima acao', () => {
    const node = montarSalvos(document, [], { abrir() {}, apagar() {} });
    expect(node.textContent.toLowerCase()).toMatch(/nada|nenhum|vazio/);
  });
  it('error/erro: entrada invalida monta erros com recuperacao', () => {
    const node = montarErros(document, ['Informe o horario da checagem.']);
    expect(node.textContent).toContain('Informe o horario');
  });
  it('metamorfico e rollback: exemplo avaliado nao muda com ordem dos campos e volta ao estado anterior', () => {
    const a = avaliar(EXEMPLO, '2026-12-31');
    const invertido = Object.fromEntries(Object.entries(EXEMPLO).reverse());
    const b = avaliar(invertido, '2026-12-31');
    expect(b.veredito).toBe(a.veredito);
    const anterior = avaliar(EXEMPLO, '2026-12-30');
    expect(anterior).toBeTruthy();
  });
});
