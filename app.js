// Nome: Jhade Adriana Condori Barragan | Prontuário: SP3198294
// Link do vídeo explicativo:https://youtu.be/8p0aWxgH6Ek?si=wXJcymtRpy34VOTZ
import Paciente from "./Paciente.js";
import PacienteConvenio from "./PacienteConvenio.js";
import PacienteParticular from "./PacienteParticular.js";

// Dados da aluna
const NOME_ALUNO = "Jhade";
const PRONTUARIO = "SP3198294";

// Cálculo da chave de personalização
const numerosProntuario = Array.from(
    PRONTUARIO.replace(/\D/g, ""),
    Number
);

let somaNumeros = 0;

// Laço de repetição para somar os números do prontuário
for (let i = 0; i < numerosProntuario.length; i++) {
    somaNumeros += numerosProntuario[i];
}

// Calcula a chave verificadora
const chavePersonalizacao = somaNumeros % 9;

// Exibição dos dados da aluna
document.getElementById("nomeAluno").textContent = NOME_ALUNO;
document.getElementById("prontuarioAluno").textContent = PRONTUARIO;
document.getElementById("chaveAluno").textContent = chavePersonalizacao;

// Escolha automática do tema
if (chavePersonalizacao % 2 === 0) {
    document.body.classList.add("tema-escuro");
} else {
    document.body.classList.add("tema-claro");
}

// Lista de pacientes
let listaPacientes = [];

// Elementos do formulário
const formulario = document.getElementById("formPaciente");
const tipoPaciente = document.getElementById("tipoPaciente");

const campoCarteirinha = document.getElementById("campoCarteirinha");
const campoValorConsulta = document.getElementById("campoValorConsulta");

const inputCarteirinha = document.getElementById("carteirinha");
const inputValorConsulta = document.getElementById("valorConsulta");

const inputCep = document.getElementById("cep");
const inputCidade = document.getElementById("cidade");

const mensagemCep = document.getElementById("mensagemCep");
const mensagemFormulario = document.getElementById("mensagemFormulario");

let cepConsultado = "";

// Mostra os campos de acordo com o tipo de atendimento
function atualizarCampos() {
    const tipo = tipoPaciente.value;

    campoCarteirinha.hidden = tipo !== "convenio";
    campoValorConsulta.hidden = tipo !== "particular";

    inputCarteirinha.required = tipo === "convenio";
    inputValorConsulta.required = tipo === "particular";

    if (tipo !== "convenio") {
        inputCarteirinha.value = "";
    }

    if (tipo !== "particular") {
        inputValorConsulta.value = "";
    }
}

tipoPaciente.addEventListener("change", atualizarCampos);

// Consulta o endereço pelo ViaCEP
async function consultarCEP() {
    const cep = inputCep.value.replace(/\D/g, "");

    if (!/^\d{8}$/.test(cep)) {
        inputCidade.value = "";
        cepConsultado = "";
        mensagemCep.textContent = "Digite um CEP válido com 8 números.";
        return false;
    }

    // Evita consultar novamente o mesmo CEP já localizado
    if (cep === cepConsultado && inputCidade.value !== "") {
        return true;
    }

    inputCidade.value = "";
    mensagemCep.textContent = "Consultando CEP...";

    try {
        const resposta = await fetch(
            `https://viacep.com.br/ws/${cep}/json/`
        );

        if (!resposta.ok) {
            throw new Error("Não foi possível consultar o CEP.");
        }

        const dados = await resposta.json();

        if (dados.erro) {
            throw new Error("CEP não encontrado.");
        }

        inputCidade.value = dados.localidade;
        cepConsultado = cep;

        mensagemCep.textContent = "CEP localizado com sucesso.";

        return true;

    } catch (erro) {
        inputCidade.value = "";
        cepConsultado = "";
        mensagemCep.textContent = erro.message;

        return false;
    }
}

// Consulta quando o usuário sai do campo CEP
inputCep.addEventListener("blur", consultarCEP);

// Formata o CEP durante a digitação
inputCep.addEventListener("input", () => {
    let valor = inputCep.value.replace(/\D/g, "").slice(0, 8);

    if (valor.length > 5) {
        valor = valor.replace(/^(\d{5})(\d+)/, "$1-$2");
    }

    inputCep.value = valor;

    inputCidade.value = "";
    cepConsultado = "";
    mensagemCep.textContent = "";
});

// Cria os quatro pacientes iniciais
function carregarPacientesIniciais() {
    listaPacientes = [
        new PacienteConvenio(
            "Ana Souza",
            1.65,
            62,
            "São Paulo",
            "CV1001"
        ),

        new PacienteConvenio(
            "Carlos Oliveira",
            1.78,
            82,
            "Campinas",
            "CV1002"
        ),

        new PacienteParticular(
            "Mariana Costa",
            1.60,
            70,
            "Santos",
            180
        ),

        new PacienteParticular(
            "Pedro Santos",
            1.75,
            68,
            "Sorocaba",
            220
        )
    ];
}

// Identifica o tipo de paciente
function identificarTipo(paciente) {
    if (paciente instanceof PacienteConvenio) {
        return "Convênio";
    }

    if (paciente instanceof PacienteParticular) {
        return "Particular";
    }

    return "Não identificado";
}

// Atualiza a tabela
function atualizarTabela() {
    const corpoTabela = document.getElementById("corpoTabela");

    corpoTabela.innerHTML = "";

    listaPacientes.forEach((paciente) => {
        const linha = document.createElement("tr");

        const dados = [
            paciente.getNome(),
            identificarTipo(paciente),
            paciente.getCidade(),
            `${paciente.getAltura().toFixed(2)} m`,
            `${paciente.getPeso().toFixed(1)} kg`,
            paciente.calcularIMC().toFixed(2),
            paciente.definirClassificacao(),
            paciente.gerarResumoAtendimento()
        ];

        dados.forEach((informacao) => {
            const celula = document.createElement("td");

            celula.textContent = informacao;
            linha.appendChild(celula);
        });

        corpoTabela.appendChild(linha);
    });
}

// Atualiza as estatísticas
function atualizarEstatisticas() {
    let totalPacientes = 0;
    let somaIMC = 0;

    // Laço tradicional
    for (let i = 0; i < listaPacientes.length; i++) {
        totalPacientes++;
    }

    // Filter para contar os pacientes de convênio
    const totalConvenio = listaPacientes.filter(
        paciente => paciente instanceof PacienteConvenio
    ).length;

    // Filter para contar os pacientes particulares
    const totalParticular = listaPacientes.filter(
        paciente => paciente instanceof PacienteParticular
    ).length;

    // For...of para somar os IMCs
    for (const paciente of listaPacientes) {
        somaIMC += paciente.calcularIMC();
    }

    // ForEach para percorrer os pacientes
    listaPacientes.forEach((paciente) => {
        console.log(
            paciente.getNome(),
            paciente.definirClassificacao()
        );
    });

    // Calcula a média do IMC
    const mediaIMC = totalPacientes > 0
        ? somaIMC / totalPacientes
        : 0;

    // Exibe os resultados
    document.getElementById("totalPacientes").textContent =
        totalPacientes;

    document.getElementById("totalConvenio").textContent =
        totalConvenio;

    document.getElementById("totalParticular").textContent =
        totalParticular;

    document.getElementById("mediaIMC").textContent =
        mediaIMC.toFixed(2).replace(".", ",");
}

// Cadastro de um novo paciente
formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    mensagemFormulario.textContent = "";

    try {
        // Confere o CEP antes de cadastrar
        const cepValido = await consultarCEP();

        if (!cepValido || inputCidade.value === "") {
            throw new Error("Consulte um CEP válido antes de cadastrar.");
        }

        const nome = document.getElementById("nome").value;
        const altura = document.getElementById("altura").value;
        const peso = document.getElementById("peso").value;
        const cidade = inputCidade.value;
        const tipo = tipoPaciente.value;

        let novoPaciente;

        // Cadastro por convênio
        if (tipo === "convenio") {
            const carteirinha = inputCarteirinha.value;

            novoPaciente = new PacienteConvenio(
                nome,
                altura,
                peso,
                cidade,
                carteirinha
            );

        // Cadastro particular
        } else if (tipo === "particular") {
            const valorConsulta = inputValorConsulta.value;

            novoPaciente = new PacienteParticular(
                nome,
                altura,
                peso,
                cidade,
                valorConsulta
            );

        } else {
            throw new Error("Selecione o tipo de atendimento.");
        }

        // Adiciona o paciente à lista
        listaPacientes.push(novoPaciente);

        // Atualiza a tabela e as estatísticas
        atualizarTabela();
        atualizarEstatisticas();

        mensagemFormulario.textContent =
            "Paciente cadastrado com sucesso!";

        // Limpa o formulário
        formulario.reset();

        atualizarCampos();

        inputCidade.value = "";
        cepConsultado = "";
        mensagemCep.textContent = "";

        document.getElementById("nome").focus();

    } catch (erro) {
        mensagemFormulario.textContent = erro.message;
    }
});

// Limpa os campos condicionais ao resetar
formulario.addEventListener("reset", () => {
    setTimeout(() => {
        atualizarCampos();

        inputCidade.value = "";
        cepConsultado = "";

        mensagemCep.textContent = "";
        mensagemFormulario.textContent = "";
    }, 0);
});

// Inicialização do painel
carregarPacientesIniciais();
atualizarCampos();
atualizarTabela();
atualizarEstatisticas();
