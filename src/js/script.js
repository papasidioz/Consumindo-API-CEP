document.addEventListener("DOMContentLoaded", () => {
  // 1. Elementos do Formulário
  const form = document.querySelector(".forms-grid");
  const cepInput = document.getElementById("cep");
  const ruaInput = document.getElementById("rua");
  const bairroInput = document.getElementById("bairro");
  const estadoInput = document.getElementById("estado");
  const cpfInput = document.getElementById("cpf");

  /* ==========================================================================
     API VIA CEP - Busca Automática de Endereço
     ========================================================================== */
  cepInput.addEventListener("blur", async () => {
    // Remove caracteres não numéricos
    const cep = cepInput.value.replace(/\D/g, "");

    // Valida se o CEP possui exatamente 8 dígitos
    if (cep.length === 8) {
      try {
        // Sinaliza carregamento
        ruaInput.value = "Buscando...";
        bairroInput.value = "Buscando...";
        estadoInput.value = "Buscando...";

        // Chamada para a API pública ViaCEP
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        if (data.erro) {
          alert("CEP não encontrado!");
          limparCamposEndereco();
          return;
        }

        // Preenche os campos automaticamente com o retorno da API
        ruaInput.value = data.logradouro || "";
        bairroInput.value = data.bairro || "";
        estadoInput.value = data.uf || "";

        // Foca no campo 'Número' após o autocompletar
        document.getElementById("numero").focus();

      } catch (error) {
        alert("Erro ao buscar o CEP. Verifique sua conexão.");
        limparCamposEndereco();
      }
    } else if (cep.length > 0) {
      alert("CEP inválido! Digite 8 números.");
      limparCamposEndereco();
    }
  });

  function limparCamposEndereco() {
    ruaInput.value = "";
    bairroInput.value = "";
    estadoInput.value = "";
  }

  /* ==========================================================================
     MÁSCARAS DE ENTRADA (Formatação enquanto digita)
     ========================================================================== */
  
  // Máscara do CEP (00000-000)
  cepInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 8) value = value.slice(0, 8);
    value = value.replace(/^(\d{5})(\d)/, "$1-$2");
    e.target.value = value;
  });

  // Máscara do CPF (000.000.000-00)
  cpfInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    e.target.value = value;
  });

  /* ==========================================================================
     VALIDAÇÃO E ENVIO DO FORMULÁRIO
     ========================================================================== */
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Impede o recarregamento padrão da página

    const cpfSemMascara = cpfInput.value.replace(/\D/g, "");

    // Validação simples de CPF
    if (cpfSemMascara.length !== 11) {
      alert("Por favor, informe um CPF válido com 11 dígitos.");
      cpfInput.focus();
      return;
    }

    // Coleta dos Dados em Formato JSON para Envio
    const formData = new FormData(form);
    const dataObject = Object.fromEntries(formData.entries());

    console.log("Dados do Formulário Prontos para Envio:", dataObject);

    // Feedback visual do envio
    const btnSubmit = document.querySelector(".btn-submit");
    btnSubmit.textContent = "Enviando...";
    btnSubmit.disabled = true;

    setTimeout(() => {
      alert("Formulário enviado com sucesso!");
      form.reset();
      btnSubmit.textContent = "Enviar";
      btnSubmit.disabled = false;
    }, 1200);
  });
});