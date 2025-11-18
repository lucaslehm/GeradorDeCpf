import CPF from "./cpf.js";

const [sucessState, errorState ] = ["hidden", ["block", "text-green-500"]];

class Input {
  static mask(input) {
    input.value = input.value
      .replace(/\D/g, "") // mantém só números
      .slice(0, 11) // limita a 11 dígitos
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }

  static showMessage(input, messageField) {
    // input vazio
    if (!input) {
      messageField.innerHTML = "Preencha o campo";
      messageField.classList(...errorState)
    }
    //CPF invalido
    if (!CPF.isCPFValid(input)) {
        messageField.innerHTML = 
    }

    // se nada der ruin - cpf é valido
    messageField.classList(sucessState)
  }
}

export default Input;
