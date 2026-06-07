





//==========================================================
// main.js — Versão Unificada (com correção do scroll suave e offset no mobile)
// ==========================================================
document.addEventListener("DOMContentLoaded", () => {
  // ================================
  // 🔹 Rolagem suave entre seções (com compensação do header)
  // ================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");

      if (targetId.length > 1 && document.querySelector(targetId)) {
        e.preventDefault();
        const target = document.querySelector(targetId);
        const header = document.querySelector(".container_header");
        const headerHeight = header ? header.offsetHeight : 0;

        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // ================================
  // 🔹 Menu fixo com cor dinâmica
  // ================================
  const menu1 = document.querySelector(".container_header");
  const menu2 = document.querySelector(".main1");
  const menu3 = document.querySelector(".nav_icon");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      menu1?.classList.add("scrolled");
      menu2?.classList.add("scrolled");
      menu3?.classList.add("scrolled");
    } else {
      menu1?.classList.remove("scrolled");
      menu2?.classList.remove("scrolled");
      menu3?.classList.remove("scrolled");
    }
  });

  // ================================
  // 🔹 Animação ao rolar
  // ================================
  const elements = document.querySelectorAll(".animate-on-scroll");

  function handleScroll() {
    const windowHeight = window.innerHeight;
    elements.forEach(element => {
      const rect = element.getBoundingClientRect();
      if (rect.top < windowHeight - 110) {
        element.classList.add("scrolled");
      } else {
        element.classList.remove("scrolled");
      }
    });
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  // ================================
  // 🔹 Tabs / Seções alternáveis
  // ================================
  const buttons = document.querySelectorAll(".tab-btn");
  const buttons2 = document.querySelectorAll(".tab-btn");
  const sections = document.querySelectorAll(".tab-section");
  const sections2 = document.querySelectorAll(".tab-section");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      buttons.forEach(b => b.classList.remove("active"));
      sections.forEach(sec => sec.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById(btn.dataset.target);
      target?.classList.add("active");
    });
  });
  buttons2.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons2.forEach(b => b.classList.remove("active"));
      buttons2.forEach(b => b.classList.remove("active"));
      sections2.forEach(sec => sec.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById(btn.dataset.target);
      target?.classList.add("active");
    });
  });

  // ==========================================================
  // 🔹 Sistema de Planos e Preços (Isolado para não bloquear a execução)
  // ==========================================================
  const initPricingSystem = () => {
    const selectUsuarios = document.querySelector(".select-custom");
    const planos = document.querySelectorAll(".plano1");

    if (!selectUsuarios || planos.length === 0) return;

    // 🔹 Preços fixos normais (sem boleto)
const precosNormais = {
  3: ["R$ 363,00", "R$ 344,85", "R$ 326,70", "R$ 302,50"],
  6: ["R$ 544,50", "R$ 517,28", "R$ 490,05", "R$ 453,75"],
  10: ["R$ 726,00", "R$ 689,70", "R$ 653,40", "R$ 605,00"],
  15: ["R$ 871,20", "R$ 827,64", "R$ 784,08", "R$ 726,00"],
  20: ["R$ 1.016,40", "R$ 965,58", "R$ 914,76", "R$ 847,00"],
  30: ["R$ 1.234,20", "R$ 1.172,49", "R$ 1.110,78", "R$ 1.028,50"],
  40: ["R$ 1.437,48", "R$ 1.365,61", "R$ 1.293,07", "R$ 1.197,90"],
  50: ["R$ 1.626,24", "R$ 1.544,93", "R$ 1.463,62", "R$ 1.355,20"],
  60: ["R$ 1.800,48", "R$ 1.711,56", "R$ 1.620,43", "R$ 1.500,40"],
  70: ["R$ 1.974,72", "R$ 1.878,18", "R$ 1.777,25", "R$ 1.645,60"],
  80: ["R$ 2.149,00", "R$ 2.044,81", "R$ 1.934,06", "R$ 1.790,80"],
  90: ["R$ 2.323,20", "R$ 2.211,44", "R$ 2.090,88", "R$ 1.936,00"],
  100: ["R$ 2.497,44", "R$ 2.378,07", "R$ 2.247,70", "R$ 2.081,20"],
  110: ["R$ 2.671,68", "R$ 2.544,70", "R$ 2.404,51", "R$ 2.226,40"],
  120: ["R$ 2.845,92", "R$ 2.711,32", "R$ 2.561,33", "R$ 2.371,60"],
  130: ["R$ 3.020,16", "R$ 2.877,95", "R$ 2.718,15", "R$ 2.516,80"],
  140: ["R$ 3.194,40", "R$ 3.044,58", "R$ 2.874,96", "R$ 2.662,00"],
  150: ["R$ 3.368,64", "R$ 3.211,21", "R$ 3.031,78", "R$ 2.807,20"],
  160: ["R$ 3.542,88", "R$ 3.377,84", "R$ 3.188,59", "R$ 2.952,40"],
  170: ["R$ 3.717,12", "R$ 3.544,46", "R$ 3.345,41", "R$ 3.097,60"],
  180: ["R$ 3.891,36", "R$ 3.711,09", "R$ 3.502,22", "R$ 3.242,80"],
  190: ["R$ 4.065,60", "R$ 3.877,72", "R$ 3.659,04", "R$ 3.388,00"],
  200: ["R$ 4.239,84", "R$ 4.044,35", "R$ 3.815,86", "R$ 3.533,20"],
  210: ["R$ 4.414,08", "R$ 4.210,98", "R$ 3.972,67", "R$ 3.678,40"],
  220: ["R$ 4.588,32", "R$ 4.377,60", "R$ 4.129,49", "R$ 3.823,60"],
  230: ["R$ 4.762,56", "R$ 4.544,23", "R$ 4.286,30", "R$ 3.968,80"],
  240: ["R$ 4.936,80", "R$ 4.710,86", "R$ 4.443,12", "R$ 4.114,00"],
  250: ["R$ 5.111,04", "R$ 4.877,49", "R$ 4.599,93", "R$ 4.259,20"],
  260: ["R$ 5.285,28", "R$ 5.044,12", "R$ 4.756,75", "R$ 4.404,40"],
  270: ["R$ 5.459,52", "R$ 5.210,74", "R$ 4.913,57", "R$ 4.549,60"],
  280: ["R$ 5.633,76", "R$ 5.377,37", "R$ 5.070,38", "R$ 4.694,80"],
  290: ["R$ 5.808,00", "R$ 5.544,00", "R$ 5.227,20", "R$ 4.840,00"],
  300: ["R$ 5.982,24", "R$ 5.710,63", "R$ 5.384,02", "R$ 4.985,20"],
  310: ["R$ 6.156,48", "R$ 5.877,26", "R$ 5.540,83", "R$ 5.130,40"],
  320: ["R$ 6.330,72", "R$ 6.043,89", "R$ 5.697,65", "R$ 5.275,60"],
};


  // 🔹 Preços fixos com boleto
 const precosBoleto = {
  3: ["R$ 363,00", "R$ 326,70", "R$ 308,55", "R$ 272,25"],
  6: ["R$ 544,50", "R$ 490,05", "R$ 462,83", "R$ 408,38"],
  10: ["R$ 726,00", "R$ 653,40", "R$ 617,10", "R$ 544,50"],
  15: ["R$ 871,20", "R$ 784,08", "R$ 740,52", "R$ 653,40"],
  20: ["R$ 1.016,40", "R$ 914,76", "R$ 863,94", "R$ 762,30"],
  30: ["R$ 1.234,20", "R$ 1.110,78", "R$ 1.049,07", "R$ 925,65"],
  40: ["R$ 1.437,48", "R$ 1.293,07", "R$ 1.221,86", "R$ 1.078,11"],
  50: ["R$ 1.626,24", "R$ 1.463,62", "R$ 1.382,30", "R$ 1.219,68"],
  60: ["R$ 1.800,48", "R$ 1.620,43", "R$ 1.530,41", "R$ 1.350,36"],
  70: ["R$ 1.974,72", "R$ 1.777,25", "R$ 1.678,51", "R$ 1.481,04"],
  80: ["R$ 2.149,00", "R$ 1.934,06", "R$ 1.826,62", "R$ 1.611,72"],
  90: ["R$ 2.323,20", "R$ 2.090,88", "R$ 1.974,72", "R$ 1.742,40"],
  100: ["R$ 2.497,44", "R$ 2.247,70", "R$ 2.122,82", "R$ 1.873,08"],
  110: ["R$ 2.671,68", "R$ 2.404,51", "R$ 2.270,93", "R$ 2.003,76"],
  120: ["R$ 2.845,92", "R$ 2.561,33", "R$ 2.419,03", "R$ 2.134,44"],
  130: ["R$ 3.020,16", "R$ 2.718,15", "R$ 2.567,14", "R$ 2.265,12"],
  140: ["R$ 3.194,40", "R$ 2.874,96", "R$ 2.715,24", "R$ 2.395,80"],
  150: ["R$ 3.368,64", "R$ 3.031,78", "R$ 2.863,34", "R$ 2.526,48"],
  160: ["R$ 3.542,88", "R$ 3.188,59", "R$ 3.011,45", "R$ 2.657,16"],
  170: ["R$ 3.717,12", "R$ 3.345,41", "R$ 3.159,55", "R$ 2.787,84"],
  180: ["R$ 3.891,36", "R$ 3.502,22", "R$ 3.307,66", "R$ 2.918,52"],
  190: ["R$ 4.065,60", "R$ 3.659,04", "R$ 3.455,76", "R$ 3.049,20"],
  200: ["R$ 4.239,84", "R$ 3.815,86", "R$ 3.603,86", "R$ 3.179,88"],
  210: ["R$ 4.414,08", "R$ 3.972,67", "R$ 3.751,97", "R$ 3.310,56"],
  220: ["R$ 4.588,32", "R$ 4.129,49", "R$ 3.900,07", "R$ 3.441,24"],
  230: ["R$ 4.762,56", "R$ 4.286,30", "R$ 4.048,18", "R$ 3.571,92"],
  240: ["R$ 4.936,80", "R$ 4.443,12", "R$ 4.196,28", "R$ 3.702,60"],
  250: ["R$ 5.111,04", "R$ 4.599,93", "R$ 4.344,38", "R$ 3.833,28"],
  260: ["R$ 5.285,28", "R$ 4.756,75", "R$ 4.492,49", "R$ 3.963,96"],
  270: ["R$ 5.459,52", "R$ 4.913,57", "R$ 4.640,59", "R$ 4.094,64"],
  280: ["R$ 5.633,76", "R$ 5.070,38", "R$ 4.788,70", "R$ 4.225,32"],
  290: ["R$ 5.808,00", "R$ 5.227,20", "R$ 4.936,80", "R$ 4.356,00"],
  300: ["R$ 5.982,24", "R$ 5.384,02", "R$ 5.084,90", "R$ 4.486,68"],
  310: ["R$ 6.156,48", "R$ 5.540,83", "R$ 5.233,01", "R$ 4.617,36"],
  320: ["R$ 6.330,72", "R$ 5.697,65", "R$ 5.381,11", "R$ 4.748,04"],
};

  const atualizarValores = () => {
    const usuarios = selectUsuarios.value;
    const valoresNormais = precosNormais[usuarios];
    const valoresBoleto = precosBoleto[usuarios];

    planos.forEach((plano, index) => {
      const preco = plano.querySelector("h2");
      const chk = plano.querySelector("input[type='checkbox']");
      const desc1 = plano.querySelector(".desconto1");
      const desc2 = plano.querySelector(".desconto2");

      if (!preco || !chk) return;

      if (valoresNormais && valoresBoleto) {
        preco.textContent = chk.checked
          ? valoresBoleto[index]
          : valoresNormais[index];
      }

      if (chk.checked) {
        desc1?.style.setProperty("display", "none");
        desc2?.style.setProperty("display", "block");
      } else {
        desc1?.style.setProperty("display", "block");
        desc2?.style.setProperty("display", "none");
      }
    });
  };

  selectUsuarios.addEventListener("change", atualizarValores);
  planos.forEach(plano => {
    const chk = plano.querySelector("input[type='checkbox']");
    chk?.addEventListener("change", atualizarValores);
  });

  atualizarValores();
  };
  
  initPricingSystem(); // Chama a função isolada
});

// ==========================================================
// 🔹 Refatoração do FAQ (Removendo duplicação)
// ==========================================================
const initFAQ = (selector) => {
    const faqItems = document.querySelectorAll(selector);
    faqItems.forEach(item => {
        const question = item.querySelector('[class^="faq-questao"]');
        if(!question) return;
        
        question.addEventListener('click', () => {
            const openItem = document.querySelector(`${selector}.active`);
            if (openItem && openItem !== item) {
                openItem.classList.remove('active');
                openItem.querySelector('[class^="faq-resposta"]').style.display = 'none';
            }
            
            item.classList.toggle('active');
            const answer = item.querySelector('[class^="faq-resposta"]');
            if(item.classList.contains('active')) {
                answer.style.display = 'block';
            } else {
                answer.style.display = 'none';
            }
        });
    });
};

initFAQ('.faq');
initFAQ('.faq_ctr');


// ================================
// 🔹 Swiper Depoimentos
// ================================

const swiperDepoimentos = new Swiper(".depoimentos_swiper", {
  loop: true,
  centeredSlides: true,
  slidesPerView: 1,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  autoplay: {
    // delay: 4500,
    delay: 60000,
    disableOnInteraction: false,
  },
  breakpoints: {
    768: {
      slidesPerView: 1,
      spaceBetween: 50,
    },
    1024: {
      slidesPerView: 1,
      spaceBetween: 80,
    },
  },
});
