import Paciente from "./Paciente.js";

class PacienteConvenio extends Paciente {
//Atributo privado
    #carteirinha;

    constructor(nome, altura, peso, cidade, carteirinha) {
        super(nome, altura, peso, cidade);

        this.setCarteirinha(carteirinha);
    }

    // Getter
    getCarteirinha() {
        return this.#carteirinha;
    }

    //Setter
    setCarteirinha(carteirinha) {
        if (
            typeof carteirinha !== "string" ||
            carteirinha.trim() === ""
        ) {
            throw new Error("Informe o número da carteirinha.");
        }

        this.#carteirinha = carteirinha.trim();
    }
    // Sobrescrita do método da clase principal
    gerarResumoAtendimento() {
        return `Convênio (Carteirinha: ${this.#carteirinha}) - Cobertura Total`;
    }
}

export default PacienteConvenio;