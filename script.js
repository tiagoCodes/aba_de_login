function cadastrar(){
    const nome = document.querySelector("#nome").value.trim()
    const senha = document.querySelector("#senha").value.trim() 

 const usuarioPadrao = "admin";
  const senhaPadrao = "admin";

    if(nome === usuarioPadrao  && senha === senhaPadrao){
        alert("Cadastro validado")
    }else{
        alert("Nome ou senha invalidos ")
    }


}