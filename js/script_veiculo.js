import { calcularIPVA } from "./script_calculo.js";

const formulario = document.getElementById("formulario-veiculo");
const listaVeiculos = document.getElementById("lista-veiculos");

function calcularSeguro(valorVeiculo) {
    return valorVeiculo * 0.10;
}

function calcularIdade(anoFabricacao) {
    const anoAtual = new Date().getFullYear();
    return anoAtual - anoFabricacao;
}

function calcularLicenciamento() {
    return 200;
}

function adicionarVeiculo(event) {

    event.preventDefault();

    const modelo = document.getElementById("modelo").value;
    const marca = document.getElementById("marca").value;
    const placa = document.getElementById("placa").value;
    const ano = Number(document.getElementById("ano").value);
    const valor = Number(document.getElementById("valor").value);
    const combustivel = document.getElementById("combustivel").value;

    const idade = calcularIdade(ano);

    const seguro = calcularSeguro(valor);

    const ipva = calcularIPVA(valor, combustivel, idade);

    const licenciamento = calcularLicenciamento();

    let valorFinal;

    if (ipva === "Isento") {
        valorFinal = seguro + licenciamento;
    } else {
        valorFinal = seguro + ipva + licenciamento;
    }

    listarVeiculo(
        modelo,
        marca,
        placa,
        idade,
        seguro,
        ipva,
        licenciamento,
        valorFinal
    );

    formulario.reset();
}

function listarVeiculo(
    modelo,
    marca,
    placa,
    idade,
    seguro,
    ipva,
    licenciamento,
    valorFinal
) {

    const item = document.createElement("div");

    item.classList.add("card");

    item.innerHTML = `
        <h3>${modelo}</h3>

        <p><strong>Marca:</strong> ${marca}</p>

        <p><strong>Placa:</strong> ${placa}</p>

        <p><strong>Idade:</strong> ${idade} anos</p>

        <p><strong>Seguro:</strong>
        R$ ${seguro.toFixed(2)}</p>

        <p><strong>IPVA:</strong>
        ${ipva === "Isento"
            ? "Isento"
            : "R$ " + ipva.toFixed(2)}</p>

        <p><strong>Licenciamento:</strong>
        R$ ${licenciamento.toFixed(2)}</p>

        <p><strong>Valor Final:</strong>
        R$ ${valorFinal.toFixed(2)}</p>

        <hr>
    `;

    listaVeiculos.appendChild(item);
}

formulario.addEventListener("submit", adicionarVeiculo);