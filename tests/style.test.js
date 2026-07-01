/**
 * Testes unitários para o arquivo style.css
 * Framework: Jest
 * Estratégia: parsear o CSS e verificar regras, propriedades e valores esperados.
 *
 * Estes testes seguem a abordagem TDD: cada teste documenta
 * uma expectativa sobre o CSS atual. Se o CSS mudar, o teste
 * falha e força uma atualização consciente.
 */

const {
  loadCSS,
  findRules,
  findRulesWithPseudo,
  getProperty,
  getAllDeclarations,
} = require('./helpers/cssLoader');

let ast;

beforeAll(() => {
  ast = loadCSS();
});

describe('Reset universal (*) ', () => {
  test('deve aplicar border: 0, margin: 0 e padding: 0 no seletor universal', () => {
    const rules = findRules(ast, '*');
    expect(rules.length).toBeGreaterThanOrEqual(1);

    const rule = rules[0];
    expect(getProperty(rule, 'border')).toBe('0');
    expect(getProperty(rule, 'margin')).toBe('0');
    expect(getProperty(rule, 'padding')).toBe('0');
  });
});

describe('header', () => {
  test('deve ter background-color rgb(255, 98, 80) e padding 3%', () => {
    const rules = findRules(ast, 'header');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'background-color')).toBe('rgb(255, 98, 80)');
    expect(getProperty(rule, 'padding')).toBe('3%');
  });
});

describe('h2', () => {
  test('deve centralizar o texto e ter color rgb(95, 53, 4)', () => {
    const rules = findRules(ast, 'h2');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'text-align')).toBe('center');
    expect(getProperty(rule, 'color')).toBe('rgb(95, 53, 4)');
  });
});

describe('nav', () => {
  test('deve ser flexbox centralizado com gap 1% e background marrom', () => {
    const rules = findRules(ast, 'nav');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'background-color')).toBe('rgb(101, 44, 8)');
    expect(getProperty(rule, 'display')).toBe('flex');
    expect(getProperty(rule, 'justify-content')).toBe('center');
    expect(getProperty(rule, 'gap')).toBe('1%');
  });
});

describe('.marrom (link do menu)', () => {
  test('estado padrão: cor branca, sem underline, padding 1%, font-size 20px', () => {
    const rules = findRules(ast, '.marrom');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'color')).toBe('white');
    expect(getProperty(rule, 'cursor')).toBe('pointer');
    expect(getProperty(rule, 'text-decoration')).toBe('none');
    expect(getProperty(rule, 'padding')).toBe('1%');
    expect(getProperty(rule, 'font-size')).toBe('20px');
  });

  test(':hover deve aplicar background laranja, scale 0.9 e borda', () => {
    const rules = findRulesWithPseudo(ast, '.marrom', ':hover');
    expect(rules.length).toBe(1);
    const rule = rules[0];
    expect(getProperty(rule, 'background-color')).toBe('rgb(242, 136, 66)');
    expect(getProperty(rule, 'transform')).toBe('scale(0.9)');
    expect(getProperty(rule, 'color')).toBe('black');
    expect(getProperty(rule, 'border')).toBe('solid 2px rgb(245, 111, 43)');
  });

  test(':active deve aplicar background rosado e scale 1.1', () => {
    const rules = findRulesWithPseudo(ast, '.marrom', ':active');
    expect(rules.length).toBe(1);
    const rule = rules[0];
    expect(getProperty(rule, 'background-color')).toBe('rgb(251, 190, 149)');
    expect(getProperty(rule, 'transform')).toBe('scale(1.1)');
    expect(getProperty(rule, 'border')).toBe('solid 2px rgb(232, 132, 82)');
  });
});

describe('.container', () => {
  test('deve ser flexbox com borda preta e space-between', () => {
    const rules = findRules(ast, '.container');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'display')).toBe('flex');
    expect(getProperty(rule, 'border')).toBe('solid 3px rgb(0, 0, 0)');
    expect(getProperty(rule, 'justify-content')).toBe('space-between');
    expect(getProperty(rule, 'transition')).toBe('0.3s');
  });
});

describe('.item', () => {
  test('estado padrão: 300x300, padding 2%, background azure', () => {
    const rules = findRules(ast, '.item');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'width')).toBe('300px');
    expect(getProperty(rule, 'height')).toBe('300px');
    expect(getProperty(rule, 'padding')).toBe('2%');
    expect(getProperty(rule, 'background-color')).toBe('azure');
    expect(getProperty(rule, 'border')).toBe('solid 2px black');
  });

  test(':hover deve ter background amarelo claro e scale 0.9', () => {
    const rules = findRulesWithPseudo(ast, '.item', ':hover');
    expect(rules.length).toBe(1);
    const rule = rules[0];
    expect(getProperty(rule, 'background-color')).toBe('rgb(246, 254, 171)');
    expect(getProperty(rule, 'transform')).toBe('scale(0.9)');
  });

  test(':active deve ter background verde', () => {
    const rules = findRulesWithPseudo(ast, '.item', ':active');
    expect(rules.length).toBe(1);
    const rule = rules[0];
    expect(getProperty(rule, 'background-color')).toBe('rgb(58, 228, 84)');
  });
});

describe('h3', () => {
  test('deve ter fundo verde, texto centralizado e borda preta', () => {
    const rules = findRules(ast, 'h3');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'text-align')).toBe('center');
    expect(getProperty(rule, 'color')).toBe('aliceblue');
    expect(getProperty(rule, 'background-color')).toBe('rgb(2, 98, 29)');
    expect(getProperty(rule, 'border')).toBe('solid 2px black');
    expect(getProperty(rule, 'border-radius')).toBe('4px');
  });
});

describe('.item_caixa01', () => {
  test('deve ter texto justificado', () => {
    const rules = findRules(ast, '.item_caixa01');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'text-align')).toBe('justify');
  });
});

describe('.container02', () => {
  test('deve inverter a direção para row-reverse', () => {
    const rules = findRules(ast, '.container02');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'flex-direction')).toBe('row-reverse');
  });
});

describe('.container01', () => {
  test('deve inverter a direção para column', () => {
    const rules = findRules(ast, '.container01');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'flex-direction')).toBe('column');
  });
});

describe('.container_topo', () => {
  test('deve ser flex centralizado com gap 2%', () => {
    const rules = findRules(ast, '.container_topo');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'display')).toBe('flex');
    expect(getProperty(rule, 'gap')).toBe('2%');
    expect(getProperty(rule, 'justify-content')).toBe('center');
  });
});

describe('.item_topo', () => {
  test('estado padrão: 60x60 com borda sólida', () => {
    const rules = findRules(ast, '.item_topo');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'width')).toBe('60px');
    expect(getProperty(rule, 'height')).toBe('60px');
    expect(getProperty(rule, 'border')).toBe('solid 2px');
  });

  test(':hover deve aplicar scale(1.3)', () => {
    const rules = findRulesWithPseudo(ast, '.item_topo', ':hover');
    expect(rules.length).toBe(1);
    expect(getProperty(rules[0], 'transform')).toBe('scale(1.3)');
  });

  test(':active deve aplicar scale(1.2)', () => {
    const rules = findRulesWithPseudo(ast, '.item_topo', ':active');
    expect(rules.length).toBe(1);
    expect(getProperty(rules[0], 'transform')).toBe('scale(1.2)');
  });
});

describe('footer', () => {
  test('deve ter fundo cinza e padding 2%', () => {
    const rules = findRules(ast, 'footer');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'background-color')).toBe('rgb(97, 97, 97)');
    expect(getProperty(rule, 'padding')).toBe('2%');
  });
});

describe('.containerfooter', () => {
  test('deve ser flexbox centralizado com gap 2%', () => {
    const rules = findRules(ast, '.containerfooter');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'display')).toBe('flex');
    expect(getProperty(rule, 'justify-content')).toBe('center');
    expect(getProperty(rule, 'gap')).toBe('2%');
  });
});

describe('.divimagem', () => {
  test('estado padrão: 60x60 com opacidade 60%', () => {
    const rules = findRules(ast, '.divimagem');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'width')).toBe('60px');
    expect(getProperty(rule, 'height')).toBe('60px');
    expect(getProperty(rule, 'opacity')).toBe('60%');
  });

  test(':hover deve aplicar scale(1.3), sombra ciano e opacidade 100%', () => {
    const rules = findRulesWithPseudo(ast, '.divimagem', ':hover');
    expect(rules.length).toBe(1);
    const rule = rules[0];
    expect(getProperty(rule, 'transform')).toBe('scale(1.3)');
    expect(getProperty(rule, 'box-shadow')).toBe('1px 1px 10px rgb(147, 255, 239)');
    expect(getProperty(rule, 'opacity')).toBe('100%');
  });

  test(':active deve aplicar scale(1.2)', () => {
    const rules = findRulesWithPseudo(ast, '.divimagem', ':active');
    expect(rules.length).toBe(1);
    expect(getProperty(rules[0], 'transform')).toBe('scale(1.2)');
  });
});

describe('h4', () => {
  test('deve ter texto centralizado, branco e fonte Arial', () => {
    const rules = findRules(ast, 'h4');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'text-align')).toBe('center');
    expect(getProperty(rule, 'color')).toBe('white');
    expect(getProperty(rule, 'font-family')).toBe('Arial, Helvetica, sans-serif');
  });
});

describe('.welcome', () => {
  test('deve ser flexbox centralizado, verde claro, com bordas arredondadas', () => {
    const rules = findRules(ast, '.welcome');
    expect(rules.length).toBeGreaterThanOrEqual(1);
    const rule = rules[0];
    expect(getProperty(rule, 'display')).toBe('flex');
    expect(getProperty(rule, 'padding')).toBe('2%');
    expect(getProperty(rule, 'justify-content')).toBe('center');
    expect(getProperty(rule, 'background-color')).toBe('rgb(185, 255, 110)');
    expect(getProperty(rule, 'border-radius')).toBe('30px');
    expect(getProperty(rule, 'margin-left')).toBe('35%');
    expect(getProperty(rule, 'margin-right')).toBe('35%');
  });

  test('deve usar a fonte Bebas Neue do Google Fonts', () => {
    const rules = findRules(ast, '.welcome');
    const rule = rules[0];
    expect(getProperty(rule, 'font-family')).toBe('"Bebas Neue", sans-serif');
    expect(getProperty(rule, 'font-weight')).toBe('400');
    expect(getProperty(rule, 'font-style')).toBe('normal');
  });
});

describe('Cobertura geral do CSS', () => {
  test('deve existir ao menos uma regra para cada seletor principal', () => {
    const expectedSelectors = [
      '*',
      'header',
      'h2',
      'nav',
      '.marrom',
      '.marrom:hover',
      '.marrom:active',
      '.container',
      '.item',
      '.item:hover',
      '.item:active',
      'h3',
      '.item_caixa01',
      '.container02',
      '.container01',
      '.container_topo',
      '.item_topo',
      '.item_topo:hover',
      '.item_topo:active',
      'footer',
      '.containerfooter',
      '.divimagem',
      '.divimagem:hover',
      '.divimagem:active',
      'h4',
      '.welcome',
    ];
    expectedSelectors.forEach((sel) => {
      const rules = sel.includes(':')
        ? findRulesWithPseudo(ast, sel.split(':')[0], ':' + sel.split(':')[1])
        : findRules(ast, sel);
      expect(rules.length).toBeGreaterThanOrEqual(1);
    });
  });
});
