//let nomeMeu = "Carlos";
//let meuSobrenome = "Neto";
//let minhaIdade = 18;
//console.log(`Meu nome e o sobrenome são ${nomeMeu} ${meuSobrenome}, ai minha idade é ${minhaIdade}`);
///___________________________________________________________________________
//let nomeProduto = "Coca-cola";
//let preço = 12.00;
//let validade = true;
//console.log(`Nome: ${nomeProduto}`);
//console.log(`Preço: R$${preço}`);
//console.log(`Validade: ${validade}`);
///___________________________________________________________________________
//const nome = prompt("Insira o nome");
//console.log(`Bem vindo, ${nome}!`);
///___________________________________________________________________________
//const nome = prompt("Insira a seu nome");
///___________________________________________________________________________
//let eduarda = prompt("Quem évoce: ");
//console.log("EU amo vossa perfeição!!!");
///___________________________________________________________________________
//let seuNome = prompt("Insira seu nome");
//let cidade = prompt("Diga o nome da sua cidade");
//let estado = prompt("Diga o seu estado");
//console.log(`Olá, ${seuNome}! Você mora em ${cidade}, ${estado} `);
///___________________________________________________________________________
//let seuNome = prompt("Insira seu nome");
//let escola = prompt("Diga o nome da sua escola");
//let anoEscolar = prompt("Qual ano está matriculada");
//console.log(`${seuNome} estuda na ${escola} e está no ${anoEscolar}`);
///___________________________________________________________________________
//let seuNome = prompt("Insira seu nome");
//et suaIdade = prompt("Insira a sua idade");
//let matriculaTecnico = prompt("Está matriculado no curso de Tecnico em Infomatica? (Sim/Não)");
//console.log(`Bem-vindo, ${seuNome}`);
//console.log(`Idade: ${suaIdade}anos`);
//console.log(`Matriculado no curso de Técnico em Informatica:${matriculaTecnico} `);
///___________________________________________________________________________
//2 da prova
//let alimento = prompt("Digar a quantia de alimentos em quilos: ");
//const dia = 50;
//let tudo = alimento / dia;
//console.log(`O seu alimento ira acabar em ${tudo} dias`);
///_______________________________________________________________________
//3 da prova
//const valorHora = Number(prompt("Informe o valor da hora trabalhada: "));
//const numerosHora = Number(prompt("Informe as horas trabalhadas: "));
//const horasExtras = Number(prompt("Quantas horas extras voce trabalhou: "));
//let finalMes = numerosHora * valorHora;
//console.log(`O seu valor da hora é ${valorHora}`);
//console.log(`O seu dinheiro no final do mês vai ser ${finalMes}`);
///___________________________________________________________________________
//let peso = Number(prompt("Insirar o seu peso em quilogramas: "));
//let altura = Number(prompt("Insirar a sua altura em metros: "));
//const imc = peso / (altura * altura);
//console.log(`O seu IMC é ${imc}`);
///___________________________________________________________________________
//let seuNome = prompt("Insirar o seu nome: ");
//const idade = Number(prompt("Insirar a sua idade: "));
//const capitalInicial = Number(prompt("O valor principal do investimento: "));
//const taxaJuros = Number(prompt("A taxa de juros anual em porcentagem: "));
///const periodoTempo = Number(prompt("O periodo de tempo em anos que o dinheiro será investido: "));
//const montante = capitalInicial + (capitalInicial * taxaJuros * periodoTempo) + (idade / 100);
//console.log(`Caro(a) ${seuNome}, com ${idade} de anos de idade, o mantante final do seu investimento será de ${montante} `);
///___________________________________________________________________________
//const notaUm = Number(prompt("Diga a nota do primeiro Bimestrer: "));
//const notaDois = Number(prompt("Diga a nota do segundo Bimestrer: "));
//const notaTres = Number(prompt("Diga a nota do terceiro Bimestrer: "));
//const notaQuantro = Number(prompt("Diga a nota do guarto Bimestrer: "));
//const notaFinal = (notaUm + notaDois + notaTres + notaQuantro) / 4;
//const passou = notaFinal >= 7;
//console.log(`Passou de ano:${passou}`);
///___________________________________________________________________________
//operaçoes1
//const numeroUm = Number(prompt("Diga o primeiro numero: "));
//const numeroDois = Number(prompt("Diga o segundo numero: "));
//const somar = numeroUm + numeroDois;
//const subtraçao = numeroUm - numeroDois;
//const diviçao = numeroUm / numeroDois;
//const multiplicar = numeroUm * numeroDois;
//console.log(`O seu primeiro numero é: ${numeroUm}`);
//console.log(`O seu segundo numero é: ${numeroDois}`);
//console.log(`A somar deles são ${somar}`);
//console.log(`A subtraçao deles é ${subtraçao}`);
//console.log(`A divição deles é ${diviçao}`);
//console.log(`A multiplicação é ${multiplicar}`);
///__________________________________________________________________________
//opeçoes2
//const numeroUm = Number(prompt("Diga o primeiro numero: "));
//const numeroDois = Number(prompt("Diga o segundo numero: "));
//const numeroTres = Number(prompt("Diga o terceiro numero: "));
//const numeroQuarto = Number(prompt("Diga o quarto numero: "));
//const somar = numeroUm + numeroDois + numeroTres + numeroQuarto;
//const subtraçao = numeroUm - numeroDois - numeroTres - numeroQuarto;
//const diviçao = numeroUm / numeroDois;
//const multiplicar = numeroUm * numeroDois;
//console.log(`O seu primeiro numero é: ${numeroUm}`);
//console.log(`O seu segundo numero é: ${numeroDois}`);
//console.log(`O seu terceiro numero é: ${numeroTres}`);
//console.log(`O seu quarto numero é: ${numeroQuarto}`);
//console.log(`A somar deles são ${somar}`);
//console.log(`A subtraçao deles é ${subtraçao}`);
//console.log(`A divição deles é ${diviçao}`);
//console.log(`A multiplicação é ${multiplicar}`);
///___________________________________________________________________________
/*
const estaçaoAno = prompt("Diga a estaçao do ano");
if (
  estaçaoAno === "verao" ||
  estaçaoAno === "inverno" ||
  estaçaoAno === "outono"
) {
  const nivelConforto = prompt(
    "Diga se o seu conforto é (economico ou confortavel)"
  );
  if (nivelConforto === "economico" || nivelConforto === "confortavel") {
    if (estaçaoAno === "verao") {
      if (nivelConforto === "economico") {
        console.log("Temperatura definida:26°C");
      } else {
        console.log("Temperatura definida:23°C");
      }
    } else if (estaçaoAno === "inverno") {
      if (nivelConforto === "economico") {
        console.log("Temperatura definida:20°C");
      } else {
        console.log("Temperatura definida:24°C");
      }
    } else if (estaçaoAno === "outono") {
      if (nivelConforto === "economico") {
        console.log("Temperatura definida:22°C");
      } else {
        console.log("Temperatura definida:21°C");
      }
    }
  } else {
    console.log("Nivel de conforto invalido");
  }
} else {
  console.log("Estaçao invalida");
}
*/
/*
const idade = prompt("Diga a sua idade");
const assitir = prompt("Quer assitir?");
const passa =
  idade >= 18
    ? assitir === "sim"
      ? "Poder entrar"
      : "Nao entrar"
    : "Nao passou";
console.log(passa);
*/
/*
const aviso = alert("Responda as perguntas a senguir e veja as informaçaoes");
const produto = prompt("Diga o produto: ");
const preço = Number(prompt("Diga o valor do dele: "));
console.log(`O produto ${produto}, tem o valor de ${preço} R$`);
*/
/*
const aviso = alert("Responda as perguntas a senguir e veja as informaçaoes");
const produto = prompt("Diga o produto: ");
const preço = Number(prompt("Diga o valor do dele: "));
alert(`O produto ${produto}, tem o valor de ${preço} R$`);*/
