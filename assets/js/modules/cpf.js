import { states } from "./states.js";

function numberGenerator() {
  return Math.floor(Math.random() * 9);
}

function parcialCPFGenerator(cpfState) {
  const parcialCPF = [];
  for (let i = 0; i < 8; i++) {
    parcialCPF.push(numberGenerator());
  }

  let stateDigit

  states.forEach(obj => {
    if (obj.abr === cpfState) {
      stateDigit = obj.verificaitonDigit
    }
  })

  parcialCPF.push(stateDigit)

  return parcialCPF;
}

function prepareCPF(cpf) {
  return Array.from(cpf.replace(/\D+/g, "")).slice(0, -2);
}

class CPF {
  static formatCPF(cpfArray) {
    return `${cpfArray[0]}${cpfArray[1]}${cpfArray[2]}.${cpfArray[3]}${cpfArray[4]}${cpfArray[5]}.${cpfArray[6]}${cpfArray[7]}${cpfArray[8]}-${cpfArray[9]}${cpfArray[10]}`;
  }

  static generateDigit(cpf) {
    let multiplicador = cpf.length + 1;

    const sumCPF = cpf
      .map((value) => {
        const calc = value * multiplicador;
        multiplicador--;
        return calc;
      })
      .reduce((acc, val) => acc + val);

    const newDigit = 11 - (sumCPF % 11);

    return newDigit > 9 ? 0 : newDigit;
  }

  static generateCPF(state) {
    // gerar 9 numeros aleatorios
    const parcialCPF = parcialCPFGenerator(state);

    // gerar os 2 ultimos digitos
    parcialCPF.push(this.generateDigit(parcialCPF));
    parcialCPF.push(this.generateDigit(parcialCPF));
    // devolver o cpf formatado
    return this.formatCPF(parcialCPF);
  }

  static isCPFValid(cpf) {
    const parcialCPF = prepareCPF(cpf)

    // gerar os 2 ultimos digitos
    parcialCPF.push(this.generateDigit(parcialCPF));
    parcialCPF.push(this.generateDigit(parcialCPF));

    const parsedCPF = this.formatCPF(parcialCPF)

    return parsedCPF === cpf
  }
}

export default CPF;
