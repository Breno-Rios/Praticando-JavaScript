/*
Desafios
Crie um contador que comece em 1 e vá até 10 usando um loop while. Mostre cada número.

Crie um contador que começa em 10 e vá até 0 usando um loop while. Mostre cada número.

Crie um programa de contagem regressiva. Peça um número e conte deste número até 0, usando um loop while no console do navegador.

Crie um programa de contagem progressiva. Peça um número e conte de 0 até esse número, usando um loop while no console do navegador.

*/

alert('Desafios: ')
//Desafio 01
console.log('Crie um contador que comece em 1 e vá até 10 usando um loop while. Mostre cada número.')

let x = 1

while(x <= 10){
  console.log(x)
  x++
}

//Desafio 02
console.log('Crie um contador que começa em 10 e vá até 0 usando um loop while. Mostre cada número.')

let y = 10

while(y >= 1){
  console.log(y)
  y--
}

//Desafio 03
console.log('Crie um programa de contagem regressiva. Peça um número e conte deste número até 0, usando um loop while no console do navegador.')

let numeroRegressivo = prompt('Escolha um número: ')

while(numeroRegressivo >= 0){
  console.log(`Contagem regressiva ${numeroRegressivo}`)
  numeroRegressivo--
}

//Desafio 04
console.log('Crie um programa de contagem progressiva. Peça um número e conte de 0 até esse número, usando um loop while no console do navegador.')
let numMax = prompt('Escolha um número: ')
let contador = 0
while(contador <= numMax){
  console.log(`Contagem progressiva ${contador}`)
  contador++
}