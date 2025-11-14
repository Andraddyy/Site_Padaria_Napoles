document.addEventListener("DOMContentLoaded", () => {
  const cart = document.getElementById("cart");
  const cartCount = document.getElementById("cart-count");
  const addToCartButtons = document.querySelectorAll(".add-to-cart");

  let count = 0;

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const card = event.target.closest(".card");
      const img = card.querySelector("img");

      // Pega posição do produto e do carrinho
      const imgRect = img.getBoundingClientRect();
      const cartRect = cart.getBoundingClientRect();

      // Clona a imagem do produto
      const flyingImg = img.cloneNode(true);
      flyingImg.style.position = "fixed";
      flyingImg.style.left = imgRect.left + "px";
      flyingImg.style.top = imgRect.top + "px";
      flyingImg.style.width = imgRect.width + "px";
      flyingImg.style.height = imgRect.height + "px";
      flyingImg.style.borderRadius = "12px";
      flyingImg.style.zIndex = 1000;
      flyingImg.style.transition = "transform 0.9s cubic-bezier(0.45, 0, 0.55, 1), opacity 0.9s";
      flyingImg.style.pointerEvents = "none";

      document.body.appendChild(flyingImg);

      // Calcula o deslocamento até o carrinho (trajetória curva)
      const deltaX = cartRect.left - imgRect.left;
      const deltaY = cartRect.top - imgRect.top;

      // Usa uma curva parabólica para o efeito de “voar”
      flyingImg.animate([
        { transform: `translate(0, 0) scale(1)`, opacity: 1 },
        { transform: `translate(${deltaX * 0.5}px, ${deltaY * 0.3}px) scale(0.8)`, opacity: 0.8 },
        { transform: `translate(${deltaX}px, ${deltaY}px) scale(0.1)`, opacity: 0.2 }
      ], {
        duration: 900,
        easing: "ease-in-out"
      });

      // Remove a imagem após a animação
      setTimeout(() => {
        flyingImg.remove();
        count++;
        cartCount.textContent = count;

        // Anima o contador do carrinho
        cartCount.style.transform = "scale(1.4)";
        cartCount.style.transition = "transform 0.2s ease";
        setTimeout(() => {
          cartCount.style.transform = "scale(1)";
        }, 200);
      }, 900);
    });
  });
});
