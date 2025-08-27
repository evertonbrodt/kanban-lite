//collections.js

//Array (Lista ordenada)
const notas = [7.5, 8,9,6.5];

//object (conjunto de pares chave:valor)
const aluno ={
    nome:"Everton",
    turma:"JS-01",
    ativo: true,
    notas,//atalho: mesmo chave e variavél
};

// map: transforma cada item - nova lista
const notasArredondadas = notas.map(n=>Math.round(n));

//filter: mantém apenas intens que passam no teste
const notasBoas = notas.filter(n=>n>=7);

//reduce: acumulam em um unico valor (soma, média, etc)
const soma = notas.reduce((acc,n)=>acc+n,0);
const media = soma/notas.length;

console.log("Aluno:",aluno);
console.log("Notas:", notas);
console.log("Arredondadas:",notasArredondadas);
console.log("Notas boas:", notasBoas);
console.log("Média:", media.toFixed(2));