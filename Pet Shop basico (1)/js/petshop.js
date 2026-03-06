// ==============================
// FUNÇÃO PRINCIPAL DO SISTEMA - AGENDAMENTOS
// ==============================
// Essa função é chamada quando o usuário clica no botão "Agendar"
function cadastrarAgendamento() {

    // ==============================
    // 1) PEGAR DADOS DIGITADOS
    // ==============================

    // Pega o texto digitado no campo com id="nome"
    let nomePet = document.getElementById("nome").value;

    // Pega a espécie selecionada
    let especiePet = document.getElementById("especie").value;

    // ==============================
    // 2) DESCOBRIR O SEXO DO PET
    // ==============================

    let opcaoSexo = document.querySelector('input[name="sexo"]:checked');
    let sexoPet = "Não informado";

    if (opcaoSexo) {
        sexoPet = opcaoSexo.value;
    }

    // ==============================
    // 3) PEGAR O SERVIÇO E VALOR
    // ==============================

    let selectServico = document.getElementById("servico");
    let servicoSelecionado = selectServico.value;
    let valorServico = document.getElementById("valor").value;

    // ==============================
    // 4) PEGAR DATA E HORÁRIO
    // ==============================

    let dataAgendamento = document.getElementById("data").value;
    let horarioAgendamento = document.getElementById("horario").value;

    // ==============================
    // 5) SALVAR OS DADOS PARA A PRÓXIMA PÁGINA
    // ==============================

    localStorage.setItem("nomePet", nomePet);
    localStorage.setItem("especiePet", especiePet);
    localStorage.setItem("sexoPet", sexoPet);
    localStorage.setItem("servicoAgendado", servicoSelecionado);
    localStorage.setItem("valorServico", valorServico);
    localStorage.setItem("dataAgendamento", dataAgendamento);
    localStorage.setItem("horarioAgendamento", horarioAgendamento);

    // ==============================
    // 6) ABRIR A PÁGINA DO COMPROVANTE
    // ==============================

    window.location.href = "comprovante.html";
}

// Função legada mantida para compatibilidade
function cadastrarPet() {
    cadastrarAgendamento();
}