class Paciente {
    // Atributos privados
    #nome;
    #altura;
    #peso;
    #cidade;

    // Construtor
    constructor(nome, altura, peso, cidade) {
        this.setNome(nome);
        this.setAltura(altura);
        this.setPeso(peso);
        this.setCidade(cidade);
    }

    // Nome
    getNome() {
        return this.#nome;
    }

    setNome(nome) {
        if (typeof nome !== "string" || nome.trim() === "") {
            throw new Error("Informe o nome do paciente.");
        }

        this.#nome = nome.trim();
    }

    // Altura
    getAltura() {
        return this.#altura;
    }

    setAltura(altura) {
        const valor = Number(altura);

        if (!Number.isFinite(valor) || valor <= 0) {
            throw new Error("A altura deve ser maior que zero.");
        }

        this.#altura = valor;
    }

    // Peso
    getPeso() {
        return this.#peso;
    }

    setPeso(peso) {
        const valor = Number(peso);

        if (!Number.isFinite(valor) || valor <= 0) {
            throw new Error("O peso deve ser maior que zero.");
        }

        this.#peso = valor;
    }

    // Cidade
    getCidade() {
        return this.#cidade;
    }

    setCidade(cidade) {
        if (typeof cidade !== "string" || cidade.trim() === "") {
            throw new Error("Informe a cidade do paciente.");
        }

        this.#cidade = cidade.trim();
    }

    // Cálculo do IMC
    calcularIMC() {
        return this.#peso / (this.#altura * this.#altura);
    }

    // Classificação do IMC
    definirClassificacao() {
        const imc = this.calcularIMC();

        if (imc < 18.5) {
            return "Abaixo do peso";
        } else if (imc < 25) {
            return "Peso normal";
        } else if (imc < 30) {
            return "Sobrepeso";
        } else {
            return "Obesidade";
        }
    }

    // Resumo padrão do atendimento
    gerarResumoAtendimento() {
        const imc = this.calcularIMC().toFixed(2);
        const classificacao = this.definirClassificacao();

        return `Paciente: ${this.#nome} | IMC: ${imc} | Classificação: ${classificacao}`;
    }
}

// Exporta a classe
export default Paciente;
