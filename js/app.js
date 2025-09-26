function adicionar() {
let quantidade = document.getElementById('quantidade');
let produto = document.getElementById('produto').value;
let nomeProduto = produto.split('-')[0];
let valorUnitario = produto.split('R$')[1];
let preco = valorUnitario * quantidade.value;
alert(nomeProduto);
alert(valorUnitario);
alert(quantidade.value);
alert(preco);
}   

function limpar() {
  
}