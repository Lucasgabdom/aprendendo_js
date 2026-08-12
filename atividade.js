
//1. Boas vindas
let nome = "Lucas";
console.log("Olá, " + nome + "! Seja bem-vindo(a) ao curso de JavaScript!");

//2. Cáculo de idade
let anoAtual = 2026
let anoNascimento = 2005
let idade = anoAtual - anoNascimento
console.log("\n---- Cálculo de idade ----");
console.log("Você tem " + idade + " anos.");

//3. Mensagem de localização
let cidade = "Curitiba"
let estado = "Paraná"
let pais = "Brasil"
console.log("\n---- Localização ----");
console.log("Você esta em " + cidade + ", " + estado + ", " + pais + ".");

//4. Tipo da variável
let temCarteira = true
console.log("\n---- Tipo da variável ----");
console.log(typeof temCarteira); // boolean

//5.Simulação bancaria
let saldo = 0
console.log("\n---- Simulação Bancária ----");
console.log("Saldo inicial:", saldo);

saldo += 100
console.log("Saldo após depósito:", saldo);

saldo -= 50
console.log("Saldo após saque:", saldo);

//6. Média de notas
let matematica = 8
let portugues = 7
let ciencias = 9
let media = (matematica + portugues + ciencias) / 3
console.log("\n---- Média de notas ----");
console.log("Média das notas:", media);

//7.Reajuste salarial
let salario = 2000
let reajuste = 0.1
let novoSalario = salario + (salario * reajuste)
console.log("\n---- Reajuste salarial ----");
console.log("Salário atual:", salario);
console.log("Novo salário após reajuste de 10%:", novoSalario);

//8.Contador de cliques
let cliques = 0
console.log("\n---- Contador de cliques ----");
console.log("Cliques iniciais:", cliques);
console.log("Cliques após 1 clique:", cliques = 1);
console.log("Cliques após mais 2 cliques:", cliques = 2);
console.log("Cliques após mais 3 cliques:", cliques = 3);

//9. Constantes não podem ser alteradas
const PI = 3.14
console.log("\n---- Constantes ----");
console.log("Valor de PI:", PI);
//PI = 3.14159 // Isso vai gerar um erro, pois não podemos alterar o valor de uma constante.

//10. Concatenando tipo diferentes
let mensagem = "O número é: "
let numero = 10 
let resultado = mensagem + numero
console.log("\n---- Concatenando tipos diferentes ----");
console.log(resultado);
console.log(typeof resultado); // string, pois o número foi convertido para string na concatenação.



