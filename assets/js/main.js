import { states } from "../js/modules/states.js";
import CPF from "../js/modules/cpf.js";
import Input from "../js/modules/inputValidations.js";


const responseField = document.querySelector("#isCPFValidResponseField")

// monta select
const select = document.querySelector("#selectState");

states.map((obj) => {
  const option = document.createElement("option");
  option.value = obj.abr;
  option.innerHTML = obj.name;
  select.appendChild(option);
});

// Lugar aonde o cpf vai:
const generatedCpf = document.querySelector("#generatedCPF");

document.querySelector("#generateCPFButton").addEventListener("click", () => {
  generatedCpf.innerHTML = CPF.generateCPF(select.value);
});

const inputCPF = document.querySelector("#cpfInput");

inputCPF.addEventListener("input", (e) => Input.mask(e.target));
