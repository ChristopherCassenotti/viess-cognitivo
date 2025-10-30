function popupCadastro() {

    fetch("../componentes/cadastro.html")
        .then(response => response.text())
        .then(html => {
            document.getElementById('popup-cadastro').innerHTML = html;
            document.getElementById('overlay').classList.add('ativo');
        })
}

function closeCadastro() {
    document.getElementById('overlay').classList.remove('ativo');
}