
const infoOperador = document.querySelector("#infoOperador");

function inicializarOperador() {
  
  let nomeOperador = sessionStorage.getItem("operador");

  if (!nomeOperador) {
    
    nomeOperador = prompt("Digite o seu nome de operador: ");

    if (!nomeOperador || nomeOperador.trim() === "") {
      nomeOperador = "Operador Anônimo";
    }

    sessionStorage.setItem("operador", nomeOperador);
  }

  infoOperador.innerHTML = `<strong>Operador atual:</strong> ${nomeOperador}`;
}

inicializarOperador();

//===================================================================================


let clientes_db = JSON.parse(localStorage.getItem("clientes_db")) || [];

function atualizarClientes_db() {
  localStorage.setItem("clientes_db", JSON.stringify(clientes_db));
}

//===================================================================================

const campoEmail = document.querySelector("#email");

campoEmail.addEventListener("blur", () => {
  const emailValue = campoEmail.value;

  if (!emailValue.includes("@")) {
  
    campoEmail.classList.add("erro");
  } else {
   
    campoEmail.classList.remove("erro");
  }
});

campoEmail.addEventListener("input", () => {
  campoEmail.classList.remove("erro");
});

//===================================================================================

const campoCep = document.querySelector("#cep");

campoCep.addEventListener("blur", async () => {
  let cep = campoCep.value;

  if (cep === "") return;

  try {

    cep = cep.replace(/\D/g, "");
    
    if (cep.length !== 8) {
      alert("CEP inválido.");
      return;
    }

    document.querySelector("#logradouro").value = "Carregando...";
    document.querySelector("#bairro").value = "Carregando...";
    document.querySelector("#cidade").value = "Carregando...";
    document.querySelector("#uf").value = "Carregando...";


    let resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    let dados = await resposta.json();

    if (dados.erro) {
      alert("CEP não encontrado!");
      limparCamposEndereco();
      return;
    }

    document.querySelector("#logradouro").value = dados.logradouro;
    document.querySelector("#bairro").value = dados.bairro;
    document.querySelector("#cidade").value = dados.localidade; 
    document.querySelector("#uf").value = dados.uf;
  } catch (erro) {
    
    alert("Erro ao consultar o CEP.");
    limparCamposEndereco();
  }
});

function limparCamposEndereco() {
  document.querySelector("#logradouro").value = "";
  document.querySelector("#complemento-numero").value = "";
  document.querySelector("#bairro").value = "";
  document.querySelector("#cidade").value = "";
  document.querySelector("#uf").value = "";
}

//=================================================================================

function simularProcessamento() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 2000);
  });
}

//=================================================================================


const formCliente = document.querySelector("#formCliente");
const containerClientes = document.querySelector("#clientes");

formCliente.addEventListener("submit", async (event) => {
  event.preventDefault();


  const botaoSalvar = formCliente.querySelector('button[type="submit"]');

  try {
    
    botaoSalvar.disabled = true;
    botaoSalvar.textContent = "Salvando...";

    
    await simularProcessamento();

    
    const nome = document.querySelector("#nome").value;
    const email = document.querySelector("#email").value;
    const plano = document.querySelector("#plano").value;
    const cep = document.querySelector("#cep").value;
    const logradouro = document.querySelector("#logradouro").value;
    const complemento = document.querySelector("#complemento-numero").value;
    const bairro = document.querySelector("#bairro").value;
    const cidade = document.querySelector("#cidade").value;
    const uf = document.querySelector("#uf").value;

    
    if (!nome || !email || !plano || !cep || !logradouro || !bairro || !cidade || !uf) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    
    const novoCliente = {
      id: Date.now(),
      nome,
      email,
      plano,
      cep,
      logradouro,
      complemento,
      bairro,
      cidade,
      uf,
    };


    clientes_db.push(novoCliente);
    atualizarClientes_db();

    
    criarCardCliente(novoCliente);

    
    formCliente.reset();
    campoEmail.classList.remove("erro");
  } catch (erro) {
    alert("Ocorreu um erro ao salvar o cliente.");
  } finally {
   
    botaoSalvar.disabled = false;
    botaoSalvar.textContent = "Cadastrar";
  }
});


function criarCardCliente(cliente) {
  const card = document.createElement("div");

  card.classList.add("card", cliente.plano);

  card.innerHTML = `
        <h3>${cliente.nome}</h3>
        <p><strong>E-mail:</strong> ${cliente.email}</p>
        <p><strong>Plano:</strong> ${cliente.plano.charAt(0).toUpperCase() + cliente.plano.slice(1)}</p>
        
        <p><strong>CEP:</strong> ${cliente.cep}</p>
        <p><strong>Endereço:</strong> ${cliente.logradouro}, ${cliente.complemento}, ${cliente.bairro}</p>
        <p><strong>Cidade:</strong> ${cliente.cidade} - ${cliente.uf}</p>
        
        <button class="btn-remover">Remover</button>
    `;
  
  const botaoRemover = card.querySelector(".btn-remover");
  botaoRemover.addEventListener("click", () => {
    clientes_db = clientes_db.filter(
      (clienteSalvo) => clienteSalvo.id !== cliente.id,
    ); 
    atualizarClientes_db();

    card.remove();
  });
  
  containerClientes.appendChild(card);
}

function carregarClientes() {
  
  containerClientes.innerHTML = "";

  
  clientes_db.forEach((cliente) => {
    criarCardCliente(cliente);
  });
}


carregarClientes();


busca.addEventListener("input", () => {
  const valorBusca = busca.value.toLowerCase(); // 

  const cards = document.querySelectorAll(".card"); 

  cards.forEach((card) => {
    const nomeCliente = card.querySelector("h3").textContent.toLowerCase(); 

    if (nomeCliente.includes(valorBusca)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
