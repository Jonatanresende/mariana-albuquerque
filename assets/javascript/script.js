// [seletor, direção de entrada]
const grupos = [
  [".banner .lado-esquerdo > :not(.espaco)", "esquerda"],
  [".banner .lado-direito img", "direita"],
  [".servico-titulo, .servico-descricao, .servico-card, .servicos .btn", ""],
  [".sobre .lado-esquerdo", "esquerda"],
  [".sobre .lado-direito", "direita"],
  [".consultoria-titulo, .consultoria-infos > h3", ""],
  [".lista li", "esquerda"],
  [".depoimento-card", "direita"],
  [".protecao-area > *", ""],
];

const observador = new IntersectionObserver(
  (entradas) => {
    entradas
      .filter((entrada) => entrada.isIntersecting)
      .forEach((entrada, i) => {
        // efeito cascata entre os itens que aparecem juntos
        entrada.target.style.setProperty("--atraso", `${i * 0.12}s`);
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target); // anima só uma vez
      });
  },
  { threshold: 0.15 }
);

grupos.forEach(([seletor, direcao]) => {
  document.querySelectorAll(seletor).forEach((el) => {
    el.classList.add("revelar");
    if (direcao) el.classList.add(direcao);
    observador.observe(el);
  });
});
