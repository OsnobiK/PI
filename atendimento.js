// ctrl + k + c - comenta o codigo
// const fila = ["Luiz", "Ana", "Roberta"];
// console.log('Fila atual: ' + fila)

// while (fila.length > 0) {
//     console.log('Atendendo o cliente: ' + fila[0]);
//     fila.shift();
//     exibirFila();
// }

// function exibirFila() {
//     if (fila.length == 0) {
//         console.log('Fila vazia!');
//     } else {
//         console.log('Fila atual: ' + fila);
//     }
// }
let fila = [];

function adicionarCliente(){
    let nome = prompt("Digite o nome do cliente:");
    if(nome){
        let confirma = confirm(`Deseja adicionar o cliente ${nome} ?`);
        if(confirma){
        fila.push(nome);
        }
}else{
    alert("Você não digitou o nome!");
}

}

function atenderCliente(){
    if(fila.length > 0){
        let nome = fila.shift();
        alert(`Cliente ${nome} atendido!`);
    }else{
        alert("Fila vazia!");

    }
}