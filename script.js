
const display = document.getElementById("display");
const historico = document.getElementById("historico");

function isOperador(char) {
    return ["+", "-", "*", "/"].includes(char);
}

function add(valor) {
    let atual = display.value;
    let ultimo = atual.slice(-1);

    if (isOperador(valor) && isOperador(ultimo)) {
        return;
    }

    if (atual === "" && isOperador(valor) && valor !== "-") {
        return;
    }

    if (valor === ".") {
        let partes = atual.split(/[\+\-\*\/]/);
        let ultimoNumero = partes[partes.length - 1];
        if (ultimoNumero.includes(".")) {
            return;
        }
    }

    display.value += valor;
}

function limpar() {
    display.value = "";
}

function calcular() {
    try {
        let expressao = display.value;

        if (isOperador(expressao.slice(-1))) {
            return;
        }

        let resultado = eval(expressao);

        if (!isFinite(resultado)) throw "Erro";

        adicionarHistorico(expressao + " = " + resultado);
        display.value = resultado;
    } catch {
        display.value = "Erro";
    }
}

function adicionarHistorico(texto) {
    const item = document.createElement("div");
    item.classList.add("item-historico");
    item.innerText = texto;
    historico.prepend(item);
}

function toggleDark() {
    document.body.classList.toggle("dark");
}

function toggleHistorico() {
    historico.classList.toggle("ativo");
}

document.addEventListener("keydown", function(event) {
    const tecla = event.key;

    if (!isNaN(tecla)) {
        add(tecla);
    }
    else if ("+-*/".includes(tecla)) {
        add(tecla);
    }
    else if (tecla === ".") {
        add(tecla);
    }
    else if (tecla === "Enter") {
        calcular();
    }
    else if (tecla === "Backspace") {
        display.value = display.value.slice(0, -1);
    }
    else if (tecla === "Escape") {
        limpar();
    }
});

module.exports = { calcular, add, limpar, toggleDark, toggleHistorico };