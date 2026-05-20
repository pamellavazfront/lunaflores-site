async function carregarPedidos() {

    const resposta = await fetch("http://localhost:8080/pedidos");

    const pedidos = await resposta.json();

    const tabela = document.getElementById("tabelaPedidos");

    tabela.innerHTML = "";

    pedidos.forEach(pedido => {

        tabela.innerHTML += `
            <tr>
                <td>${pedido.id}</td>
                <td>${pedido.cliente}</td>
                <td>${pedido.produto}</td>
                <td>${pedido.status}</td>
                <td>
                    <button onclick="verDetalhes(${pedido.id})">
                        Detalhes
                    </button>
                </td>
            </tr>
        `;
    });
}

carregarPedidos();