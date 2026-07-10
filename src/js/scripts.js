// ==========================
// CADASTRO E CEP
// ==========================

const cadastro = document.getElementById("cadastro");
const cep = document.getElementById("cep");

if (cep) {
    cep.addEventListener("blur", buscarCEP);
}

function buscarCEP() {

    const valor = cep.value.replace(/\D/g, "");

    if (valor.length !== 8) {

        alert("CEP inválido!");

        cep.focus();

        return;
    }

    fetch(`https://viacep.com.br/ws/${valor}/json/`)
        .then(resposta => resposta.json())
        .then(dados => {

            if (dados.erro) {

                alert("CEP não encontrado.");

                document.getElementById("logradouro").value = "";
                document.getElementById("bairro").value = "";
                document.getElementById("cidade").value = "";
                document.getElementById("estado").value = "";

                cep.focus();

                return;
            }

            document.getElementById("logradouro").value = dados.logradouro;
            document.getElementById("bairro").value = dados.bairro;
            document.getElementById("cidade").value = dados.localidade;
            document.getElementById("estado").value = dados.uf;

        })

        .catch(() => {

            alert("Erro ao consultar o CEP.");

        });

}

// ==========================
// CONFIRMAÇÃO DE SENHA
// ==========================

const confirmarSenha = document.getElementById("confirmarSenha");

if (confirmarSenha) {

    confirmarSenha.addEventListener("blur", function () {

        const senha = document.getElementById("senha").value;

        if (senha !== "" && senha !== confirmarSenha.value) {

            alert("As senhas não são iguais!");

            confirmarSenha.value = "";

            confirmarSenha.focus();

        }

    });

}

// ==========================
// ENVIO DO CADASTRO
// ==========================

if (cadastro) {

    cadastro.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("email").value;
        const senha = document.getElementById("senha").value;
        const confirmar = document.getElementById("confirmarSenha").value;

        const validarEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!validarEmail.test(email)) {

            alert("Digite um e-mail válido!");

            document.getElementById("email").focus();

            return;

        }

        if (senha !== confirmar) {

            document.getElementById("confirmarSenha").style.border = "2px solid red";

            alert("As senhas não são iguais!");

            return;
        }

        document.getElementById("confirmarSenha").style.border = "";

        if (document.getElementById("logradouro").value === "") {

            alert("Informe um CEP válido.");

            cep.focus();

            return;

        }

        // ==========================
        // LOCAL STORAGE
        // ==========================

        const usuario = {

            nome: document.getElementById("nome").value,

            usuario: document.getElementById("usuario").value,

            email: document.getElementById("email").value,

            cep: document.getElementById("cep").value,

            rua: document.getElementById("logradouro").value,

            numero: document.getElementById("numero").value,

            bairro: document.getElementById("bairro").value,

            cidade: document.getElementById("cidade").value,

            estado: document.getElementById("estado").value,

            complemento: document.getElementById("complemento").value

        };

        localStorage.setItem("usuario", JSON.stringify(usuario));

        console.log("Dados salvos:", usuario);

        alert("Cadastro realizado com sucesso! Agora você pode jogar.");

        window.location.href = "index.html";

    });

}

// ==========================
// BOTÃO JOGAR
// ==========================

function jogar() {

    const usuario = localStorage.getItem("usuario");

    if (usuario) {

        alert("Bom jogo!");

        return;

    }

    const resposta = confirm(
        "Para jogar é necessário realizar um cadastro.\n\nDeseja ir para a página de cadastro?"
    );

    if (resposta) {

        window.location.href = "cadastro.html";

    }

}

// ==========================
// MENU CATEGORIAS
// ==========================

const dropdowns = document.querySelectorAll(".dropdown > a");

dropdowns.forEach(function (menu) {

    menu.addEventListener("click", function (e) {

        e.preventDefault();

        this.parentElement.classList.toggle("ativo");

    });

});