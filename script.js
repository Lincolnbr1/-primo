function verificarPrimo() {
    var x = document.getElementById("numero").value;
    var saida = document.getElementById("saida");

    if (x === "") {
        saida.innerHTML = "Por favor, digite um número!";
        return;
    }

    x = Number(x);

    if (x < 2) {
        saida.innerHTML = "N";
        return;
    }

    var primo = true;

    for (var i = 2; i < x; i++) {
        if (x % i == 0) {
            primo = false;
        }
    }

    if (primo) {
        saida.innerHTML = "S";
    } else {
        saida.innerHTML = "N";
    }
}