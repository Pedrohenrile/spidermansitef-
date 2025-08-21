// --- Animação de entrada dos cards ---
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, i) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    setTimeout(() => {
      card.style.transition = "0.8s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, i * 200);
  });
});

// --- Animação de "teia caindo" no título ---
const title = document.querySelector(".spiderman-title");
const web = document.createElement("div");
web.innerHTML = "";
web.style.position = "absolute";
web.style.top = "-50px";
web.style.left = "50%";
web.style.fontSize = "2em";
web.style.transition = "1s ease-in-out";
document.body.appendChild(web);

setTimeout(() => {
  web.style.top = "80px";
}, 500);

// --- Efeito hover no botão ---
const btn = document.querySelector(".btn");
btn.addEventListener("mouseover", () => {
  btn.innerText = "🕷️ Vamos!";
});
btn.addEventListener("mouseout", () => {
  btn.innerText = "Explorar";
});

// --- Lançar teia ao clicar no botão ---
btn.addEventListener("click", (e) => {
  e.preventDefault();

  // cria a teia (linha branca)
  const teia = document.createElement("div");
  teia.style.position = "absolute";
  teia.style.top = "0";
  teia.style.left = btn.getBoundingClientRect().left + btn.offsetWidth / 2 + "px";
  teia.style.width = "2px";
  teia.style.height = "0px";
  teia.style.background = "#fff";
  teia.style.zIndex = "999";
  teia.style.transition = "height 0.6s ease-out";
  document.body.appendChild(teia);

  // anima a teia descendo até o botão
  setTimeout(() => {
    teia.style.height = btn.getBoundingClientRect().top + "px";
  }, 50);

  // depois puxa a página para "Novidades"
  setTimeout(() => {
    document.querySelector(".gradient").scrollIntoView({ behavior: "smooth" });
    teia.remove();
  }, 1000);
});


//

