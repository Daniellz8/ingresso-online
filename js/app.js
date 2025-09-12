function comprar() {
    let tipoIngresso= document.getElementById("tipo-ingresso").value;

    let qtd = document.getElementById("qtd").value;
    let qtdCompra = parseInt(qtd,10);

    let pista = document.getElementById("qtd-pista").textContent;
    let qtdPista = parseInt(pista,10);

    let superior = document.getElementById("qtd-superior").textContent;
    let qtdSuperior = parseInt(superior,10);

    let inferior = document.getElementById("qtd-inferior").textContent;
    let qtdInferior = parseInt(inferior,10);

    const msgErro = 'ERRO!  Verifique se o valor em Qtde foi inserido corretamente.';

    switch (tipoIngresso){
        case 'pista':
            if((qtdCompra > qtdPista) || (qtdCompra <= 0) || isNaN(qtdCompra)){
                alert(msgErro);
                qtd = document.getElementById("qtd").value = '';
                break;
            }else if(qtdCompra <= qtdPista){
                pista = qtdPista - qtdCompra;
                document.getElementById("qtd-pista").textContent = pista;
                qtd = document.getElementById("qtd").value = '';
                break;
            }
        case 'superior':
            if((qtdCompra > qtdSuperior) || (qtdCompra <= 0) || isNaN(qtdCompra)){
                alert(msgErro);
                qtd = document.getElementById("qtd").value = '';
                break;
            }else if(qtdCompra <= qtdSuperior){
                superior = qtdSuperior - qtdCompra;
                document.getElementById("qtd-superior").textContent = superior;
                qtd = document.getElementById("qtd").value = '';
                break;
            }
        case 'inferior':
            if((qtdCompra > qtdInferior) || (qtdCompra <= 0) || isNaN(qtdCompra)){
                alert(msgErro);
                qtd = document.getElementById("qtd").value = '';
                break;
            }else if(qtdCompra <= qtdInferior){
                inferior = qtdInferior - qtdCompra;
                document.getElementById("qtd-inferior").textContent = inferior;
                qtd = document.getElementById("qtd").value = '';
                break;
            }
    }

}