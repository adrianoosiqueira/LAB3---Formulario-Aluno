class Aluno {
  constructor(nome, idade, curso, notaFinal) {
    this.nome = nome;
    this.idade = parseInt(idade);
    this.curso = curso;
    this.notaFinal = parseFloat(notaFinal);
  }

  isAprovado() {
    return this.notaFinal >= 7;
  }

  toString() {
    return `${this.nome} (${this.curso}) - Nota: ${this.notaFinal}`;
  }
}

const form = document.getElementById("formAluno");
const tabela = document.querySelector("#tabelaAlunos tbody");
const relatoriosDiv = document.getElementById("relatorios");

let alunos = [];
let editIndex = -1;

const renderTabela = () => {
  tabela.innerHTML = "";
  alunos.forEach((aluno, index) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${aluno.nome}</td>
      <td>${aluno.idade}</td>
      <td>${aluno.curso}</td>
      <td>${aluno.notaFinal}</td>
      <td>${aluno.isAprovado() ? "Sim" : "Não"}</td>
      <td>
        <button onclick="editarAluno(${index})">Editar</button>
        <button onclick="excluirAluno(${index})">Excluir</button>
      </td>
    `;
    tabela.appendChild(linha);
  });
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const idade = document.getElementById("idade").value;
  const curso = document.getElementById("curso").value;
  const notaFinal = document.getElementById("notaFinal").value;

  if (!nome || !idade || !curso || !notaFinal) {
    alert("Preencha todos os campos!");
    return;
  }

  if (editIndex === -1) {
    const novoAluno = new Aluno(nome, idade, curso, notaFinal);
    alunos.push(novoAluno);
    alert("Aluno cadastrado com sucesso!");
  } else {
    alunos[editIndex] = new Aluno(nome, idade, curso, notaFinal);
    editIndex = -1;
    form.querySelector("button[type='submit']").textContent = "Cadastrar";
    alert("Aluno atualizado com sucesso!");
  }

  form.reset();
  renderTabela();
});

window.editarAluno = (index) => {
  const aluno = alunos[index];
  document.getElementById("nome").value = aluno.nome;
  document.getElementById("idade").value = aluno.idade;
  document.getElementById("curso").value = aluno.curso;
  document.getElementById("notaFinal").value = aluno.notaFinal;
  editIndex = index;
  form.querySelector("button[type='submit']").textContent = "Atualizar";
};

window.excluirAluno = (index) => {
  if (confirm("Deseja realmente excluir este aluno?")) {
    alunos.splice(index, 1);
    renderTabela();
    alert("Aluno excluído com sucesso!");
  }
};

// Relatórios
document.getElementById("btnAprovados").addEventListener("click", () => {
  const aprovados = alunos.filter(a => a.isAprovado());
  relatoriosDiv.innerHTML = "<h3>Alunos Aprovados:</h3>" +
    aprovados.map(a => a.toString()).join("<br>");
});

document.getElementById("btnMediaNotas").addEventListener("click", () => {
  if (alunos.length === 0) return alert("Nenhum aluno cadastrado!");
  const media = alunos.reduce((acc, a) => acc + a.notaFinal, 0) / alunos.length;
  relatoriosDiv.innerHTML = `<h3>Média das Notas:</h3> ${media.toFixed(2)}`;
});

document.getElementById("btnMediaIdades").addEventListener("click", () => {
  if (alunos.length === 0) return alert("Nenhum aluno cadastrado!");
  const media = alunos.reduce((acc, a) => acc + a.idade, 0) / alunos.length;
  relatoriosDiv.innerHTML = `<h3>Média das Idades:</h3> ${media.toFixed(2)}`;
});

document.getElementById("btnOrdemAlfabetica").addEventListener("click", () => {
  const nomes = alunos.map(a => a.nome).sort();
  relatoriosDiv.innerHTML = "<h3>Nomes em Ordem Alfabética:</h3>" + nomes.join("<br>");
});

document.getElementById("btnQtdCursos").addEventListener("click", () => {
  const qtdCursos = alunos.reduce((acc, a) => {
    acc[a.curso] = (acc[a.curso] || 0) + 1;
    return acc;
  }, {});
  relatoriosDiv.innerHTML = "<h3>Quantidade de Alunos por Curso:</h3>" +
    Object.entries(qtdCursos).map(([curso, qtd]) => `${curso}: ${qtd}`).join("<br>");
});
