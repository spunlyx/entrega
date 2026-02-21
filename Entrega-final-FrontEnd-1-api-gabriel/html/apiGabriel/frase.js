function obtenerFrase() {

    fetch("https://api.quotable.io/random")
        .then(response => response.json())
        .then(data => {

            document.getElementById("frase").innerText = `"${data.content}"`;
            document.getElementById("autor").innerText = `- ${data.author}`;

        })
        .catch(error => {
            console.log("Error:", error);
        });

}
obtenerFrase();