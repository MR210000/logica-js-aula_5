alert('Jogo da Megasena');
let numeroMaximo = 60;
let tentativas = 1;
while (tentativas <= 6) {
    let numeroSorteado = parseInt(Math.random() * numeroMaximo + 1);
    alert ('Sorteio = ' + tentativas);
    alert ('Numero Sorteado = ' + numeroSorteado);
    tentativas++;}

