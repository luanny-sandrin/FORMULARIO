let cep = document.getElementById("cep")
let cpf = document.getElementById("cpf")
let telefone = document.getElementById("telefone")
let cnpj = document.getElementById("cnpj")
let codigo = document.getElementById("codigo")

//CEP
cep.addEventListener("input", () => {
    let CEP = document.getElementById("cep").value
    CEP = CEP.slice(0, 18)
      document.getElementById("cep").value = CEP

    if (CEP[2] != ".") {
        if (CEP[2] != undefined) {
           document.getElementById("cep").value = CEP.slice(0, 2) + "." + CEP.slice(2)
        }
    }
    if (CEP[6] != "-") {
        if (CEP[6] != undefined) {
            document.getElementById("cep").value = CEP.slice(0, 6) + "-" + CEP.slice(6)
        }
    }
});

//CPF
cpf.addEventListener("input", () => {
    let CPF = document.getElementById("cpf").value
    CPF = CPF.slice(0, 14)
      document.getElementById("cpf").value = CPF

    if (CPF[3] != ".") {
        if (CPF[3] != undefined) {
           document.getElementById("cpf").value = CPF.slice(0, 3) + "." + CPF.slice(3)
        }
    }
  
     if (CPF[7] != ".") {
        if (CPF[7] != undefined) {
           document.getElementById("cpf").value = CPF.slice(0, 7) + "." + CPF.slice(7)
        }
    }
    
    if (CPF[11] != "-") {
        if (CPF[11] != undefined) {
           document.getElementById("cpf").value = CPF.slice(0, 11) + "-" + CPF.slice(11)
        }
    }
});

//TELEFONE
telefone.addEventListener("input", () => {
    let TEL = document.getElementById("telefone").value
    TEL = TEL.slice(0, 16)
      document.getElementById("telefone").value = TEL

    if (TEL[0] != "(") {
        if (TEL[0] != undefined) {
           document.getElementById("telefone").value = TEL.slice(0, 0) + "(" + TEL.slice(0)
        }
    }
    if (TEL[3] != ")") {
        if (TEL[3] != undefined) {
           document.getElementById("telefone").value = TEL.slice(0, 3) + ")" + TEL.slice(3)
        }
    }
     if (TEL[4] != " ") {
        if (TEL[4] != undefined) {
           document.getElementById("telefone").value = TEL.slice(0, 4) + " " + TEL.slice(4)
        }
    }
      if (TEL[6] != " ") {
        if (TEL[6] != undefined) {
           document.getElementById("telefone").value = TEL.slice(0, 6) + " " + TEL.slice(6)
        }
    }
     if (TEL[11] != "-") {
        if (TEL[11] != undefined) {
           document.getElementById("telefone").value = TEL.slice(0, 11) + "-" + TEL.slice(11)
        }
    }
});

//CNPJ
cnpj.addEventListener("input", () => {
    let CNPJ = document.getElementById("cnpj").value
    CNPJ = CNPJ.slice(0, 18)
      document.getElementById("cnpj").value = CNPJ

    if (CNPJ[2] != ".") {
        if (CNPJ[2] != undefined) {
           document.getElementById("cnpj").value = CNPJ.slice(0, 2) + "." + CNPJ.slice(2)
        }
    }
    if (CNPJ[6] != ".") {
        if (CNPJ[6] != undefined) {
            document.getElementById("cnpj").value = CNPJ.slice(0, 6) + "." + CNPJ.slice(6)
        }
    }
    if (CNPJ[10] != "/") {
        if (CNPJ[10] != undefined) {
            document.getElementById("cnpj").value = CNPJ.slice(0, 10) + "/" + CNPJ.slice(10)
        }
    }
    if (CNPJ[15] != "-") {
        if (CNPJ[15] != undefined) {
            document.getElementById("cnpj").value = CNPJ.slice(0, 15) + "-" + CNPJ.slice(15)
        }
    }
});

//CÓDIGO
codigo.addEventListener("input", () => {
    let codigo = document.getElementById("codigo").value
    codigo = codigo.slice(0, 20)
      document.getElementById("codigo").value = codigo

    if (codigo[2] != "_") {
        if (codigo[2] != undefined) {
           document.getElementById("codigo").value = codigo.slice(0, 2) + "_" + codigo.slice(2)
        }
    }
    if (codigo[5] != "/") {
        if (codigo[5] != undefined) {
           document.getElementById("codigo").value = codigo.slice(0, 5) + "/" + codigo.slice(5)
        }
    }
       if (codigo[6] != "/") {
        if (codigo[6] != undefined) {
           document.getElementById("codigo").value = codigo.slice(0, 6) + "/" + codigo.slice(6)
        }
    }
      if (codigo[10] != "-") {
        if (codigo[10] != undefined) {
           document.getElementById("codigo").value = codigo.slice(0, 10) + "-" + codigo.slice(10)
        }
    }
    if (codigo[14] != ".") {
        if (codigo[14] != undefined) {
           document.getElementById("codigo").value = codigo.slice(0, 14) + "." + codigo.slice(14)
        }
    }
    if (codigo[15] != "9") {
        if (codigo[15] != undefined) {
           document.getElementById("codigo").value = codigo.slice(0, 15) + "9" + codigo.slice(15)
        }
    }
    if (codigo[15] != ".") {
        if (codigo[15] != undefined) {
           document.getElementById("codigo").value = codigo.slice(0, 15) + "." + codigo.slice(15)
        }
    }
});

//BOTÃO DE ENVIAR-ENVIADO
const formulario = document.getElementById("formulario");
const divConfirmacao = document.getElementById("enviada");
const botaoFechar = document.getElementById("fechar");

formulario.addEventListener("submit", function(event) {
  event.preventDefault(); //USADO PARA A DIV NÃO DESAPARECER INSTANTANEAMENTE
  divConfirmacao.style.display = "grid"; 
});
botaoFechar.addEventListener("click", function() {
  divConfirmacao.style.display = "none";
});