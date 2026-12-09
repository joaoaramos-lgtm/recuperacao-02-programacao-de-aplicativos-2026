let visitas = [
    {
        id: 1,
        empresa: "Cerâmica Vale Azul",
        cidade: "Tijucas",
        area: "Produção",
        turma: "DS 2026",
        responsavel: "Ana Ribeiro",
        data: "2026-12-15",
        horario: "08:30",
        vagas: 20,
        observacoes: "Usar calçado fechado."
    },
    {
        id: 2,
        empresa: "Centro Logístico Horizonte",
        cidade: "Itajaí",
        area: "Logística",
        turma: "LOG 2026",
        responsavel: "Marcos Lima",
        data: "2026-12-17",
        horario: "13:45",
        vagas: 16,
        observacoes: ""
    }
];

const campoEmpresa = document.getElementById("empresa");
const campoCidade = document.getElementById("cidade");
const campoArea = document.getElementById("area");
const campoTurma = document.getElementById("turma");
const campoProfessorResponsavel = document.getElementById("professor-responsavel");
const campoData = document.getElementById("data");
const campoHorarioSaida = document.getElementById("horario-saida");
const campoNumerosVagas = document.getElementById("numeros-vagas");
const campoObservacoes = document.getElementById("observacoes");

const botaoCadastrar = document.getElementById("botao-cadastrar");
const botaoCancelar = document.getElementById("botao-cancelar");
const listaVisitas = document.getElementById("lista-visitas");
const modeloOficina = document.getElementById("modelo-visita");
const mensagem = document.getElementById("mensagem");

// Guarda o ID da oficina que está sendo editada.
// Se for null, o formulário está no modo de cadastro.
let idEmEdicao = null;

// Mostra uma mensagem para o usuário.
function mostrarMensagem(texto) {
  mensagem.textContent = texto;
}

function limparFormulario() {
  campoEmpresa.value = "";
  campoCidade.value = "";
  campoArea.value = "";
  campoTurma.value = "";
  campoProfessorResponsavel.value = "";
  campoData.value = "";
  campoHorarioSaida.value = "";
  campoNumerosVagas.value = "";
  campoObservacoes.value = "";

  idEmEdicao = null;
  botaoCadastrar.textContent = "Cadastrar visita";
  botaoCancelar.hidden = true;
}

function formatarData(data) {
  const partes = data.split("-");
  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function listarVisitas() {
  listaVisitas.innerHTML = "";

  visitas.forEach(function (visitas) {
    const card = modeloVisita.content.cloneNode(true);

    card.querySelector(".area").textContent = visita.area;
    card.querySelector(".empresa").textContent = visita.empresa;

    const observacoes = card.querySelector(".observacoes");
    observacoes.textContent = visita.observacoes;
    observacoes.hidden = visita.observacoes === "";

    // Botão para carregar os dados da oficina no formulário.
    card.querySelector(".editar").addEventListener("click", function () {
      editarVisita(visita.id);
    });

    // Botão para excluir somente a oficina selecionada.
    card.querySelector(".excluir").addEventListener("click", function () {
      excluirVisita(visita.id);
    });

    listaVisitas.appendChild(card);
  });
}

// Verifica os campos antes de cadastrar ou atualizar.
function validarFormulario() {
  if (
    campoEmpresa.value.trim() === "" ||
    campoCidade.value === "" ||
    campoArea.value === "" ||
    campoData.value === "" ||
    campoTurma.value === "" ||
    campoProfessorResponsavel.value === "" ||
    campoHorarioSaida.value === "" ||
    campoData.value === "" ||
    campoHorarioSaida.value === "" ||
    campoNumerosVagas.value === "" ||
    campoObservacoes === ""
  ) {
    mostrarMensagem("Preencha todos os campos obrigatórios.");
    return false;
  }

}

function pegarDadosFormulario() {
  return {
    empresa: campoEmpresa.value.trim(),
    cidade: campoCidade.value,
    turma: campoTurma.value,
    professor: campoProfessorResponsavel.value,
    data: Number(campoData.value),
    saida: Number(campoHorarioSaida.value),
    vagas: Number(campoNumerosVagas.value),
    observacoes: campoObservacoes.value.trim(),
};
}


// Exclui a oficina somente depois da confirmação.
function excluirVisita(id) {
  const confirmar = confirm("Tem certeza de que deseja excluir esta visita?");

  if (confirmar) {
    visitas = visitas.filter(function (visita) {
      return visita.id !== id;
    });

    // Se a oficina excluída estava em edição, limpa o formulário.
    if (idEmEdicao === id) {
      limparFormulario();
    }

    listarVisitas();
    mostrarMensagem("Visita excluída com sucesso.");
  }
}

// Eventos dos botões do formulário.
botaoCadastrar.addEventListener("click", salvarVisita);

botaoCancelar.addEventListener("click", function () {
  limparFormulario();
  mostrarMensagem("Edição cancelada.");
});

// Exibe os dois exemplos assim que a página é aberta.
listarVisitas();
