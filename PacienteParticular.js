import Paciente from "./Paciente.js";

class PacienteParticular extends Paciente {
// Atributo privado
    #valorConsulta;

    constructor(nome, altura, peso, cidade, valorConsulta) {
        super(nome, altura, peso, cidade);

        this.setValorConsulta(valorConsulta);
    }

    // Getter
    getValorConsulta() {
        return this.#valorConsulta;
    }

    // Setter
    setValorConsulta(valorConsulta) {
        const valor = Number(valorConsulta);

        if (!Number.isFinite(valor) || valor <= 0) {
            throw new Error("O valor da consulta deve ser maior que zero.");
        }

        this.#valorConsulta = valor;
    }

    // Sobrescrita do método da classe principal
    gerarResumoAtendimento() {
        let valorFinal = this.#valorConsulta;
        let mensagem = "Valor integral";

        if (this.definirClassificacao() !== "Peso normal") {
            valorFinal = this.#valorConsulta * 0.85;
            mensagem = "Retorno com desconto de 15%";
        }

        const valorFormatado = valorFinal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

        return `Particular - ${mensagem} - Valor: ${valorFormatado}`;
    }
}

export default PacienteParticular;
