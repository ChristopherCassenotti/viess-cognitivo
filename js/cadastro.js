function popupCadastro() {
    //Faz uma requisao no html
    fetch("../componentes/cadastro.html")
        .then(response => response.text()) //espera a respota
        .then(html => {// insere a resposta dentro do campo e exibe na tela
            document.getElementById('popup-cadastro').innerHTML = html;
            document.getElementById('overlay').classList.add('ativo');
        })
}
//retira a campo da tela
function closeCadastro() {
    document.getElementById('overlay').classList.remove('ativo');
}