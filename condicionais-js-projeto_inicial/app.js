/* 
Desafios
Pergunte ao usuário qual é o dia da semana. Se a resposta for "Sábado" ou "Domingo", mostre "Bom fim de semana!". Caso contrário, mostre "Boa semana!".

Verifique se um número digitado pelo usuário é positivo ou negativo. Mostre um alerta informando.

Crie um sistema de pontuação para um jogo. Se a pontuação for maior ou igual a 100, mostre "Parabéns, você venceu!". Caso contrário, mostre "Tente novamente para ganhar.".

Crie uma mensagem que informa o usuário sobre o saldo da conta, usando uma template string para incluir o valor do saldo.

Peça ao usuário para inserir seu nome usando prompt. Em seguida, mostre um alerta de boas-vindas usando esse nome.

*/

// Desafio 01
console.log('Pergunte ao usuário qual é o dia da semana. Se a resposta for "Sábado" ou "Domingo", mostre "Bom fim de semana!". Caso contrário, mostre "Boa semana!".')

let diaSemana = prompt('Qual o dia da semana? ');

if (diaSemana=='Sábado' || diaSemana=='Domingo'){
  alert('Bom fim de semana!');
}
else{
  alert('Boa semana!');
}

//Desafio 02
console.log('Verifique se um número digitado pelo usuário é positivo ou negativo. Mostre um alerta informando.')
let numDigitado = prompt('Digite um número: ');

if (numDigitado > 0){
  alert(`O número ${numDigitado} é positivo.`)
}
else{

  alert(`O número ${numDigitado} é negativo.`)
}

//Desafio 03

console.log('Crie um sistema de pontuação para um jogo. Se a pontuação for maior ou igual a 100, mostre "Parabéns, você venceu!". Caso contrário, mostre "Tente novamente para ganhar.".')

let pontuacao = prompt("Qual foi sua pontuação? ")

if(pontuacao >= 100){
  alert('Parabéns, você venceu!')
}
else{
  alert('Tente novamente para ganhar.')
}

//Desafio 04
console.log('Crie uma mensagem que informa o usuário sobre o saldo da conta, usando uma template string para incluir o valor do saldo.')

let saldo = 100
let valorSacado = prompt('Quanto deseja sacar? ')

if(valorSacado <= saldo){
  saldo = saldo - valorSacado
  alert(`O saldo atual da sua conta é ${saldo}`)
}
else{
  alert('Saldo insuficiente!')
}

//Desafio 05
console.log('Peça ao usuário para inserir seu nome usando prompt. Em seguida, mostre um alerta de boas-vindas usando esse nome.')

let usuario = prompt('Digite seu nome: ')

alert(`Seja bem vindo(a) ${usuario}!`)



