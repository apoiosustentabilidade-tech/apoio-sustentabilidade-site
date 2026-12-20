const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle?.addEventListener('click', () => {
  nav?.classList.toggle('open');
});

// Menu Serviços - controle para celular
const dropdown = document.querySelector('.nav-dropdown');
const dropdownToggle = document.querySelector('.nav-dropdown-toggle');

dropdownToggle?.addEventListener('click', (event) => {
  if (window.innerWidth <= 900) {
    event.preventDefault();
    event.stopPropagation();
    dropdown?.classList.toggle('open');
  }
});

// Ao clicar em qualquer link do menu, fecha o menu mobile
nav?.querySelectorAll('a:not(.nav-dropdown-toggle)').forEach((link) => {
  link.addEventListener('click', () => {
    nav?.classList.remove('open');
    dropdown?.classList.remove('open');
  });
});

const ano = document.getElementById('ano');

if (ano) {
  ano.textContent = new Date().getFullYear();
}


/* =========================
   MÁSCARA DO CNPJ
========================= */

const cnpjInput = document.getElementById('cnpj');

cnpjInput?.addEventListener('input', (event) => {
  let value = event.target.value
    .replace(/\D/g, '')
    .slice(0, 14);

  value = value.replace(/^(\d{2})(\d)/, '$1.$2');
  value = value.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
  value = value.replace(/\.(\d{3})(\d)/, '.$1/$2');
  value = value.replace(/(\d{4})(\d)/, '$1-$2');

  event.target.value = value;

  event.target.setCustomValidity('');
});
const telefoneInput = document.getElementById('telefone');

telefoneInput?.addEventListener('input', (event) => {
  let value = event.target.value
    .replace(/\D/g, '')
    .slice(0, 11);

  if (value.length > 10) {
    value = value.replace(
      /^(\d{2})(\d{5})(\d{4})$/,
      '($1) $2-$3'
    );
  } else if (value.length > 6) {
    value = value.replace(
      /^(\d{2})(\d{4})(\d{0,4})$/,
      '($1) $2-$3'
    );
  } else if (value.length > 2) {
    value = value.replace(
      /^(\d{2})(\d{0,5})$/,
      '($1) $2'
    );
  } else if (value.length > 0) {
    value = value.replace(
      /^(\d{0,2})$/,
      '($1'
    );
  }

  event.target.value = value;
  event.target.setCustomValidity('');
});

const cidadeSelect = document.getElementById('cidade');
const cidadeOutroInput = document.getElementById('cidadeOutro');

cidadeSelect?.addEventListener('change', () => {
  const outroSelecionado = cidadeSelect.value === 'Outro município';

  if (outroSelecionado) {
    cidadeOutroInput.style.display = 'block';
    cidadeOutroInput.required = true;
    cidadeOutroInput.focus();
  } else {
    cidadeOutroInput.style.display = 'none';
    cidadeOutroInput.required = false;
    cidadeOutroInput.value = '';
  }
});
/* =========================
   ENVIO DO FORMULÁRIO
========================= */

document.getElementById('leadForm')?.addEventListener('submit', (event) => {
  event.preventDefault();

  const empresa =
    document.getElementById('empresa')?.value.trim() || '';

  const cnpj =
    document.getElementById('cnpj')?.value.trim() || '';

  const nome =
    document.getElementById('nome')?.value.trim() || '';

  const telefone =
    document.getElementById('telefone')?.value.trim() || '';

  const email =
    document.getElementById('email')?.value.trim() || '';

  const servico =
    document.getElementById('servico')?.value || '';

  const cidadeSelecionada =
  document.getElementById('cidade')?.value.trim() || '';

const cidadeOutro =
  document.getElementById('cidadeOutro')?.value.trim() || '';

const cidade =
  cidadeSelecionada === 'Outro município'
    ? cidadeOutro
    : cidadeSelecionada;


  /* =========================
     VALIDAÇÃO DO CNPJ
     CNPJ É OPCIONAL
  ========================= */

  if (cnpj) {
    const cnpjDigits = cnpj.replace(/\D/g, '');

    if (cnpjDigits.length !== 14) {
      cnpjInput?.setCustomValidity(
        'Informe um CNPJ com 14 dígitos ou deixe o campo em branco.'
      );

      cnpjInput?.reportValidity();

      return;
    }
  }

  cnpjInput?.setCustomValidity('');


  /* =========================
     MONTA A MENSAGEM
  ========================= */

  const linhas = [
    'Olá! Gostaria de solicitar uma avaliação/cotação pelo site da Apoio Sustentabilidade.',
    '',
    `Empresa: ${empresa}`,
    `Responsável: ${nome}`,
    `Telefone / WhatsApp: ${telefone}`
  ];


  if (cnpj) {
    linhas.push(`CNPJ: ${cnpj}`);
  }


  if (email) {
    linhas.push(`E-mail: ${email}`);
  }


  if (servico) {
    linhas.push(`Tipo de resíduo / serviço: ${servico}`);
  }


  if (cidade) {
    linhas.push(`Cidade / local da operação: ${cidade}`);
  }


  linhas.push('');
  linhas.push('Necessidade / demanda:');
  linhas.push(demanda);


  const text = linhas.join('\n');


  /* =========================
     ABRE O WHATSAPP
  ========================= */

  const whatsappURL =
    `https://wa.me/5511994576047?text=${encodeURIComponent(text)}`;

  window.open(
    whatsappURL,
    '_blank',
    'noopener,noreferrer'
  );
});

const btnEmail = document.getElementById('btnEmail');
const leadForm = document.getElementById('leadForm');

btnEmail?.addEventListener('click', () => {
  if (!leadForm) return;

  if (!leadForm.reportValidity()) {
    return;
  }

  const empresa =
    document.getElementById('empresa')?.value.trim() || '';

  const cnpj =
    document.getElementById('cnpj')?.value.trim() || '';

  const nome =
    document.getElementById('nome')?.value.trim() || '';

  const telefone =
    document.getElementById('telefone')?.value.trim() || '';

  const email =
    document.getElementById('email')?.value.trim() || '';

  const servico =
    document.getElementById('servico')?.value || '';

  const cidadeSelecionada =
    document.getElementById('cidade')?.value.trim() || '';

  const cidadeOutro =
    document.getElementById('cidadeOutro')?.value.trim() || '';

  const cidade =
    cidadeSelecionada === 'Outro município'
      ? cidadeOutro
      : cidadeSelecionada;

  const demanda =
    document.getElementById('demanda')?.value.trim() || '';

  const telefoneDigits = telefone.replace(/\D/g, '');

  if (telefoneDigits.length !== 10 && telefoneDigits.length !== 11) {
    const telefoneInput = document.getElementById('telefone');

    telefoneInput?.setCustomValidity(
      'Informe um telefone válido com DDD.'
    );

    telefoneInput?.reportValidity();
    return;
  }

  document.getElementById('telefone')?.setCustomValidity('');

  const assunto =
    'Solicitação de avaliação - Apoio Sustentabilidade';

  const corpo = [
    'Olá, gostaria de solicitar uma avaliação.',
    '',
    `Empresa: ${empresa}`,
    cnpj ? `CNPJ: ${cnpj}` : '',
    `Responsável: ${nome}`,
    `Telefone / WhatsApp: ${telefone}`,
    email ? `E-mail: ${email}` : '',
    `Cidade / local: ${cidade}`,
    `Tipo de resíduo / serviço: ${servico}`,
    '',
    'Necessidade / demanda:',
    demanda
  ]
    .filter(Boolean)
    .join('\n');

  const mailto =
    `mailto:apoiosustentabilidade@gmail.com` +
    `?subject=${encodeURIComponent(assunto)}` +
    `&body=${encodeURIComponent(corpo)}`;

  window.location.href = mailto;

leadForm.reset();

cidadeOutroInput.style.display = 'none';
cidadeOutroInput.required = false;
cidadeOutroInput.value = '';
});

/* =========================================
   APOIO - ASSISTENTE VIRTUAL GLOBAL V3.1
   ========================================= */

;(function () {
  "use strict";

  function instalarAssistenteGlobal() {

    const antigos = document.querySelectorAll(
      "a.whatsapp-float"
    );

    if (!antigos.length) return;

    function removerAntigos() {
      if (document.getElementById("apoio-chat-abrir")) {
        antigos.forEach(function (botao) {
          botao.remove();
        });
      }
    }

    if (document.getElementById("apoio-assistente")) {
      removerAntigos();
      return;
    }

    function carregarAssistente() {

      const existente = document.querySelector(
        'script[src*="assistente-apoio.js"]'
      );

      if (existente) {
        existente.addEventListener(
          "load", removerAntigos, { once: true }
        );
        removerAntigos();
        return;
      }

      const js = document.createElement("script");

      js.src = "assistente-apoio.js?v=3.1";
      js.onload = removerAntigos;

      document.head.appendChild(js);
    }

    const cssExistente = document.querySelector(
      'link[href*="assistente-apoio.css"]'
    );

    if (cssExistente) {

      if (cssExistente.sheet) {
        carregarAssistente();
      } else {
        cssExistente.addEventListener(
          "load", carregarAssistente, { once: true }
        );
      }

    } else {

      const css = document.createElement("link");

      css.rel = "stylesheet";
      css.href = "assistente-apoio.css?v=3";
      css.onload = carregarAssistente;

      document.head.appendChild(css);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded", instalarAssistenteGlobal
    );
  } else {
    instalarAssistenteGlobal();
  }

})();

/* FIM DO ASSISTENTE VIRTUAL GLOBAL */
