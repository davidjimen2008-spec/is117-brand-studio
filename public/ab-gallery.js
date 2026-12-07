(() => {
  const frame = document.querySelector(".product-image-frame");
  const model = document.querySelector("#gallery-model");
  const shirt = document.querySelector("#gallery-shirt");
  const minus = document.querySelector("#gallery-minus");
  const plus = document.querySelector("#gallery-plus");
  const level = document.querySelector("#gallery-level");
  const wearerImage = frame.querySelector(".wearer-image");
  const renderingLabel = frame.querySelector(
    ".product-illustration > .micro-label",
  );
  let zoom = 1;
  let shirtOnly = true;
  function draw() {
    frame.classList.toggle("shirt-only", shirtOnly);
    model.setAttribute("aria-pressed", String(!shirtOnly));
    shirt.setAttribute("aria-pressed", String(shirtOnly));
    wearerImage.setAttribute("aria-hidden", String(shirtOnly));
    renderingLabel.hidden = shirtOnly;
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
