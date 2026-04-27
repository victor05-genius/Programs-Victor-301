const aluno = {
    nome: "carlinn do grau",
    idade: "17",
    turma: "301",
    curso: "informática"
}

aluno_copia = aluno
aluno_copia.idade = 25

console.log(aluno_copia)
console.log(aluno)