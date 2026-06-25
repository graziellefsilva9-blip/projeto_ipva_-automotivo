const formulario = document.getElementById("formulario-veiculo");
const listaVeiculos = document.getElementById("lista-veiculos");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const modelo = document.getElementById("modelo").value;
    const marca = document.getElementById("marca").value;
    const placa = document.getElementById("placa").value;
    const ano = Number(document.getElementById("ano").value);
    const valor = Number(document.getElementById("valor").value);
    const combustivel = document.getElementById("combustivel").value;

    // Seguro = 10%
    const seguro = valor * 0.10;

    // Cálculo da idade do veículo
    const anoAtual = new Date().getFullYear();
    const idadeVeiculo = anoAtual - ano;

    let ipva;

    if (idadeVeiculo > 20) {
        ipva = "Isento";
    } else {

        switch (combustivel) {
            case "gasolina":
                ipva = valor * 0.20;
                break;

            case "etanol":
                ipva = valor * 0.15;
                break;

            case "bicombustivel":
                ipva = valor * 0.10;
                break;

            case "hibrido":
                ipva = valor * 0.08;
                break;

            case "eletrico":
                ipva = valor * 0.02;
                break;

            default:
                ipva = 0;
        }

        ipva = `R$ ${ipva.toFixed(2)}`;
    }

    const veiculo = document.createElement("div");

    veiculo.classList.add("card");

    veiculo.innerHTML = `
        <p><strong>Placa:</strong> ${placa}</p>
        <p><strong>Modelo:</strong> ${modelo}</p>
        <p><strong>Marca:</strong> ${marca}</p>
        <p><strong>Ano:</strong> ${ano}</p>
        <p><strong>Seguro:</strong> R$ ${seguro.toFixed(2)}</p>
        <p><strong>IPVA:</strong> ${ipva}</p>
        <hr>
    `;

    listaVeiculos.appendChild(veiculo);

    formulario.reset();
});