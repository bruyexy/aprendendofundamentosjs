function login() {
    let usuario = prompt("Digite seu usuário:");
    let senha = prompt("Digite sua senha:");

    if (usuario == "Usuario" && senha == "1234") {
        alert("Login certo! Seja bem-vindo.");
    } else {
        alert("Usuário ou senha incorretos.");
    }
}

login();
