/**
 * Arquivo de Testes da Calculadora
 *
 * Autor: Denvx
 * Data de Criação: 04/03/2026
 * Última Modificação: 04/03/2026
 *
 * Descrição:
 * Este arquivo contém testes unitários para a calculadora web desenvolvida com HTML, CSS e JavaScript.
 * Os testes cobrem as principais funções: cálculo de expressões, adição de valores ao display,
 * validações de entrada, limpeza, toggles de modo escuro e histórico, e tratamento de erros.
 *
 * Tecnologias Utilizadas nos Testes:
 * - Jest: Framework de testes.
 * - jsdom: Para simulação do DOM em ambiente Node.js.
 *
 * Estrutura dos Testes:
 * - Testes para a função calcular: validações e cálculos matemáticos.
 * - Testes para a função add: entrada de números e operadores.
 * - Testes para limpar: reset do display.
 * - Testes para toggles: alternância de modos visuais.
 */

describe('Função calcular', () => {

    beforeEach(() => {
        // Configuração inicial: simula o DOM necessário para os testes
        document.body.innerHTML = `
            <input id="display" />
            <div id="historico"></div>
        `;
        jest.resetModules(); // Reseta módulos para isolamento entre testes
    });

    // Grupo: Testes de Cálculo Básico
    //1 - Testa cálculo básico de soma
    test('Deve calcular uma soma corretamente', () => {
        const { calcular } = require('./script');
        const display = document.getElementById("display");
        display.value = "2+3";

        calcular();

        expect(display.value).toBe("5");
    });

    //2 - Testa validação: não calcular se expressão termina com operador
    test('Não deve calcular se terminar com operador', () => {
        const { calcular } = require('./script');
        const display = document.getElementById("display");
        display.value = "2+";

        calcular();

        expect(display.value).toBe("2+");
    });

    //3 - Testa tratamento de erro: divisão por zero
    test('Divisão por zero deve retornar erro', () => {
        const { calcular } = require('./script');
        const display = document.getElementById("display");
        display.value = "2/0";

        calcular();

        expect(display.value).toBe("Erro");
    });

    //4 - Testa cálculo básico de subtração
    test('Deve calcular uma subtração corretamente', () => {
        const { calcular } = require('./script');
        const display = document.getElementById("display");
        display.value = "10-4";

        calcular();

        expect(display.value).toBe("6");
    });

    //5 - Testa cálculo básico de multiplicação
    test('Deve calcular uma multiplicação corretamente', () => {
        const { calcular } = require('./script');
        const display = document.getElementById("display");
        display.value = "3*4";

        calcular();

        expect(display.value).toBe("12");
    });

    //6 - Testa cálculo com números decimais
    test('Deve calcular números decimais corretamente', () => {
        const { calcular } = require('./script');
        const display = document.getElementById("display");
        display.value = "2.5+2.5";

        calcular();

        expect(display.value).toBe("5");
    });

    //7 - Testa cálculo com múltiplas operações (precedência)
    test('Deve calcular múltiplas operações corretamente', () => {
        const { calcular } = require('./script');
        const display = document.getElementById("display");
        display.value = "2+3*2";

        calcular();

        expect(display.value).toBe("8");
    });

    // Grupo: Testes de Tratamento de Erros
    //8 - Testa tratamento de erro: expressão inválida
    test('Expressão inválida deve retornar Erro', () => {
        const { calcular } = require('./script');
        const display = document.getElementById("display");
        display.value = "abc";

        calcular();

        expect(display.value).toBe("Erro");
    });

    //9 - Testa tratamento de erro: campo vazio
    test('Campo vazio não deve quebrar o sistema', () => {
        const { calcular } = require('./script');
        const display = document.getElementById("display");
        display.value = "";

        calcular();

        expect(display.value).toBe("Erro");
    });

    //10 - Testa adição ao histórico após cálculo
    test('Deve adicionar cálculo no histórico', () => {
        const { calcular } = require('./script');
        const display = document.getElementById("display");
        const historico = document.getElementById("historico");

        display.value = "4+1";

        calcular();

        expect(historico.children.length).toBe(1);
        expect(historico.children[0].innerText).toBe("4+1 = 5");
    });

    // Grupo: Testes da Função add
    //11 - Testa função add: adicionar número
    test('Deve adicionar número ao display', () => {
        const { add } = require('./script');
        const display = document.getElementById("display");
        display.value = "";

        add('5');

        expect(display.value).toBe("5");
    });

    //12 - Testa função add: adicionar operador válido
    test('Deve adicionar operador após número', () => {
        const { add } = require('./script');
        const display = document.getElementById("display");
        display.value = "5";

        add('+');

        expect(display.value).toBe("5+");
    });

    //13 - Testa função add: impedir operador consecutivo
    test('Não deve adicionar operador consecutivo', () => {
        const { add } = require('./script');
        const display = document.getElementById("display");
        display.value = "5+";

        add('*');

        expect(display.value).toBe("5+");
    });

    //14 - Testa função add: impedir operador no início (exceto -)
    test('Não deve adicionar operador no início exceto -', () => {
        const { add } = require('./script');
        const display = document.getElementById("display");
        display.value = "";

        add('+');

        expect(display.value).toBe("");
    });

    //15 - Testa função add: permitir - no início
    test('Deve permitir - no início', () => {
        const { add } = require('./script');
        const display = document.getElementById("display");
        display.value = "";

        add('-');

        expect(display.value).toBe("-");
    });

    //16 - Testa função add: impedir ponto decimal duplicado no mesmo número
    test('Não deve adicionar ponto decimal duplicado', () => {
        const { add } = require('./script');
        const display = document.getElementById("display");
        display.value = "5.2";

        add('.');

        expect(display.value).toBe("5.2");
    });

    // Grupo: Testes de Outras Funções
    //17 - Testa função limpar: limpar display
    test('Deve limpar o display', () => {
        const { limpar } = require('./script');
        const display = document.getElementById("display");
        display.value = "123";

        limpar();

        expect(display.value).toBe("");
    });

    //18 - Testa toggleDark: alternar classe dark no body
    test('Deve alternar modo escuro', () => {
        const { toggleDark } = require('./script');
        document.body.classList.remove('dark');

        toggleDark();

        expect(document.body.classList.contains('dark')).toBe(true);

        toggleDark();

        expect(document.body.classList.contains('dark')).toBe(false);
    });

    //19 - Testa toggleHistorico: alternar classe ativo no histórico
    test('Deve alternar visibilidade do histórico', () => {
        const { toggleHistorico } = require('./script');
        const historico = document.getElementById("historico");
        historico.classList.remove('ativo');

        toggleHistorico();

        expect(historico.classList.contains('ativo')).toBe(true);

        toggleHistorico();

        expect(historico.classList.contains('ativo')).toBe(false);
    });

    //20 - Testa cálculo com números negativos
    test('Deve calcular com números negativos', () => {
        const { calcular } = require('./script');
        const display = document.getElementById("display");
        display.value = "-5+3";

        calcular();

        expect(display.value).toBe("-2");
    });

});