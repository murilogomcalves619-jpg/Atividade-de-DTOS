class pedidoDTO {
    constructor(cliente, telefone, doce, bebida, preco) {
        this.cliente = cliente;
        this.telefone = telefone;
        this.doce = doce;
        this.bebida = bebida;
        this.preco = preco;
    }

    validar() {
        if (!this.cliente) {
            throw new Error("Nome obrigatório");
        }

        if (!this.telefone || this.telefone.length < 8) {
            throw new Error("Telefone inválido");
        }

        if (!this.doce) {
            throw new Error("Doce obrigatório");
        }

        if (!this.bebida) {
            throw new Error("Bebida obrigatória");
        }

        if (isNaN(this.preco) || this.preco <= 0) {
            throw new Error("Preço inválido");
        }

        return true;
    }
}

let pedidos = [];

const precosDoces = {
    "Brigadeiro": 5,
    "Bolo de Cenoura": 8,
    "Bolo de Laranja": 8,
    "Palha Italiana": 6,
    "Copo da Felicidade": 12
};

const precosBebidas = {
    "Refrigerante": 6,
    "Suco": 7,
    "Água": 4
};

function atualizarPreco() {
    const doce = document.getElementById("doce").value;
    const bebida = document.getElementById("bebida").value;

    const precoDoce = precosDoces[doce] || 0;
    const precoBebida = precosBebidas[bebida] || 0;

    document.getElementById("preco").value = precoDoce + precoBebida;
}

document.getElementById("doce").addEventListener("change", atualizarPreco);
document.getElementById("bebida").addEventListener("change", atualizarPreco);

function adicionarPedido() {
    try {
        const cliente = document.getElementById("cliente").value;
        const telefone = document.getElementById("telefone").value;
        const doce = document.getElementById("doce").value;
        const bebida = document.getElementById("bebida").value;
        const preco = parseFloat(document.getElementById("preco").value);

        const pedido = new pedidoDTO(cliente, telefone, doce, bebida, preco);
        pedido.validar();

        pedidos.push(pedido);

        atualizarLista();

        document.getElementById("cliente").value = "";
        document.getElementById("telefone").value = "";
        document.getElementById("doce").value = "";
        document.getElementById("bebida").value = "";
        document.getElementById("preco").value = "";

    } catch (erro) {
        alert(erro.message);
    }
}

function excluirPedido(index) {
    pedidos.splice(index, 1);
    atualizarLista();
}

function atualizarLista() {
    const lista = document.getElementById("listaPedidos");
    lista.innerHTML = "";

    pedidos.forEach((p, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            Cliente: ${p.cliente} <br>
            Telefone: ${p.telefone} <br>
            Doce: ${p.doce} <br>
            Bebida: ${p.bebida} <br>
            Preço: R$ ${p.preco.toFixed(2)} <br><br>
            <button onclick="excluirPedido(${index})">❌ Excluir</button>
        `;

        lista.appendChild(li);
    });

    const total = pedidos.reduce((soma, p) => soma + p.preco, 0);

    document.getElementById("totalPedidos").innerText =
        "Total: R$ " + total.toFixed(2);
}