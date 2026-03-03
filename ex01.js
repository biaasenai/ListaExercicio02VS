const readline = require('readline');

 const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
 });
 
 rl.question("Digite o saldo da conta:", (valor1) => {
    let valor = Number(valor1)
    if (valor >= 0) {
    console.log("O saldo é positivo.");
} else {
    console.log("O saldo é negativo.");
}
rl.close();
 });
