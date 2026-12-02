const campoTarefa = document.getElementById("task-name");
const campoData = document.getElementById("task-date");
const campoPrioridade = document.getElementById("task-priority");

const botaoAdicionar = document.getElementById("add-task");
const listaTarefas = document.getElementById("task-list");

const botoesFiltro = document.querySelectorAll(".botao-filtro");

const contadorTotal = document.getElementById("total-tarefas");
const contadorPendentes = document.getElementById("tarefas-pendentes");
const contadorConcluidas = document.getElementById("tarefas-concluidas");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

let filtroAtual = "todas";

// Guarda o índice da tarefa que está sendo editada
let indiceEmEdicao = null;

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function atualizarContadores() {

    const total = tarefas.length;

    const concluidas = tarefas.filter(function(tarefa) {
        return tarefa.concluida === true;
    }).length;

    const pendentes = total - concluidas;

    contadorTotal.textContent = total;
    contadorPendentes.textContent = pendentes;
    contadorConcluidas.textContent = concluidas;
}

function mostrarTarefas() {

    listaTarefas.innerHTML = "";

    let tarefasFiltradas = tarefas;

    if (filtroAtual === "pendentes") {
        tarefasFiltradas = tarefas.filter(function(tarefa) {
            return tarefa.concluida === false;
        });
    }

    if (filtroAtual === "concluidas") {
        tarefasFiltradas = tarefas.filter(function(tarefa) {
            return tarefa.concluida === true;
        });
    }

    tarefasFiltradas.forEach(function(tarefa) {

        const indice = tarefas.indexOf(tarefa);

        const novaTarefa = document.createElement("li");
        novaTarefa.classList.add("item-tarefa");

        if (tarefa.concluida) {
            novaTarefa.classList.add("concluida");
        }

        const texto = document.createElement("span");
        texto.textContent = tarefa.nome;

        texto.addEventListener("click", function() {
            tarefa.concluida = !tarefa.concluida;
            salvarTarefas();
            mostrarTarefas();
        });

        novaTarefa.appendChild(texto);

        const prioridade = document.createElement("small");
        prioridade.classList.add("prioridade", tarefa.prioridade);
        prioridade.textContent = "Prioridade: " + tarefa.prioridade;

        novaTarefa.appendChild(prioridade);

        if (tarefa.data !== "") {
            const prazo = document.createElement("small");
            prazo.classList.add("prazo");
            prazo.textContent = "Entrega: " + tarefa.data;

            novaTarefa.appendChild(prazo);
        }

        // Botão de editar
        const botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";

        botaoEditar.addEventListener("click", function() {

            campoTarefa.value = tarefa.nome;
            campoData.value = tarefa.data;
            campoPrioridade.value = tarefa.prioridade;

            indiceEmEdicao = indice;

            botaoAdicionar.textContent = "Salvar alterações";

            campoTarefa.focus();
        });

        novaTarefa.appendChild(botaoEditar);

        // Botão de excluir
        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";

        botaoExcluir.addEventListener("click", function() {

            tarefas.splice(indice, 1);

            if (indiceEmEdicao === indice) {
                cancelarEdicao();
            }

            salvarTarefas();
            mostrarTarefas();
        });

        novaTarefa.appendChild(botaoExcluir);

        listaTarefas.appendChild(novaTarefa);
    });

    atualizarContadores();

    botoesFiltro.forEach(function(botao) {
        botao.classList.remove("ativo");

        if (botao.dataset.filtro === filtroAtual) {
            botao.classList.add("ativo");
        }
    });
}

// Limpar o formulário e cancelar edição
function cancelarEdicao() {

    indiceEmEdicao = null;

    campoTarefa.value = "";
    campoData.value = "";
    campoPrioridade.value = "media";

    botaoAdicionar.textContent = "Adicionar";
}

// Adicionar ou editar uma tarefa
botaoAdicionar.addEventListener("click", function() {

    const textoTarefa = campoTarefa.value.trim();
    const dataTarefa = campoData.value;
    const prioridadeTarefa = campoPrioridade.value;

    if (textoTarefa === "") {
        alert("Digite uma tarefa primeiro!");
        return;
    }

    if (indiceEmEdicao !== null) {

        // Atualizar tarefa existente
        tarefas[indiceEmEdicao].nome = textoTarefa;
        tarefas[indiceEmEdicao].data = dataTarefa;
        tarefas[indiceEmEdicao].prioridade = prioridadeTarefa;

        cancelarEdicao();

    } else {

        // Criar uma nova tarefa
        const novaTarefa = {
            nome: textoTarefa,
            data: dataTarefa,
            prioridade: prioridadeTarefa,
            concluida: false
        };

        tarefas.push(novaTarefa);

        campoTarefa.value = "";
        campoData.value = "";
        campoPrioridade.value = "media";
    }

    salvarTarefas();
    mostrarTarefas();
});

// Trocar os filtros
botoesFiltro.forEach(function(botao) {

    botao.addEventListener("click", function() {
        filtroAtual = botao.dataset.filtro;
        mostrarTarefas();
    });

});

mostrarTarefas();

