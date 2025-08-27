//basics.js
//1) Variáveis e constantes
const nome = "Everton"; //valor não sera reatribuido
let idade = 30; //let pode mudar depois

//2)Típos básicos
const aprovado =true; //boolean
const altura = 1.78; //number
const saudacao = `Ola, ${nome}!`;//template string (interpolação)

//3) Operadores
const anoNascimento = 2025 - idade;//subtração
const maiorDeIdade = idade >=18;//comparação

console.log(saudacao);
console.log("Altura:", altura);
console.log("Ano de nascimento (estimado):", anoNascimento);
console.log("Maior de idade?", maiorDeIdade);