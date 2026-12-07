(() => {
  const frame = document.querySelector(".product-image-frame");
  const model = document.querySelector("#gallery-model");
  const shirt = document.querySelector("#gallery-shirt");
  const minus = document.querySelector("#gallery-minus");
  const plus = document.querySelector("#gallery-plus");
  const level = document.querySelector("#gallery-level");
  const wearerImage = frame.querySelector(".wearer-image");
  let zoom = 1;
  let shirtOnly = false;
  function draw() {
    frame.classList.toggle("ab-shirt-only", shirtOnly);
    model.setAttribute("aria-pressed", String(!shirtOnly));
    shirt.setAttribute("aria-pressed", String(shirtOnly));
    wearerImage.setAttribute("aria-hidden", String(shirtOnly));
    wearerImage.style.transform = "scale(" + (shirtOnly ? 1 : zoom) + ")";
    frame.querySelector(".product-illustration img").style.transform =
      "scale(" + (shirtOnly ? zoom : 1) + ")";
    level.textContent = Math.round(zoom * 100) + "%";
    minus.disabled = zoom <= 1;
    plus.disabled = zoom >= 2;
  }
  model.addEventListener("click", () => {
    shirtOnly = false;
    zoom = 1;
    draw();
  });
  shirt.addEventListener("click", () => {
    shirtOnly = true;
    zoom = 1;
    draw();
  });
  minus.addEventListener("click", () => {
    zoom = Math.max(1, zoom - 0.25);
    draw();
  });
  plus.addEventListener("click", () => {
    zoom = Math.min(2, zoom + 0.25);
    draw();
  });
  draw();
})();
