async function enviarNome() {

    const nome =
        document.getElementById('nome').value;

    const resposta = await fetch('/saudacao', {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({ nome })
    });

    const dados = await resposta.json();

    document.getElementById('resultado')
        .innerText = dados.mensagem;
}