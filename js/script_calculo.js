export function calcularIPVA(valorVeiculo, combustivel, idadeVeiculo) {

    if (idadeVeiculo > 20) {
        return "Isento";
    }

    let aliquota = 0;

    switch (combustivel.toLowerCase()) {

        case "gasolina":
            aliquota = 0.20;
            break;

        case "etanol":
            aliquota = 0.15;
            break;

        case "bicombustivel":
            aliquota = 0.10;
            break;

        case "hibrido":
            aliquota = 0.08;
            break;

        case "eletrico":
            aliquota = 0.02;
            break;

        default:
            aliquota = 0;
    }

    return valorVeiculo * aliquota;
}