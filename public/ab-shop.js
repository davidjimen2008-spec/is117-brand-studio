"use strict";
(() => {
  const form = document.querySelector("#product-form");
  if (!form) return;
  const sizeInputs = [...form.querySelectorAll('input[name="size"]')];
  const quantityInput = document.querySelector("#quantity");
  const quantityError = document.querySelector("#quantity-error");
  const sizeError = document.querySelector("#size-error");
  const liveTotal = document.querySelector("#live-total");
  const bagCount = document.querySelector("#bag-count");
  const bagStatus = document.querySelector("#bag-status");
  const bagItems = document.querySelector("#bag-items");
  const bagTotal = document.querySelector("#bag-total");
  const clearBag = document.querySelector("#clear-bag");
  const checkoutForm = document.querySelector("#checkout-form");
  const checkoutMessage = document.querySelector("#checkout-message");
  const historyList = document.querySelector("#order-history-list");
  const historyStatus = document.querySelector("#history-status");
  const motion = window.atmMotion;
  const sizes = ["S", "M", "L", "XL"];
  const unitPrice = 28;
  const storageKey = "above-the-mean-review3-demo-orders-v1";
  let bag = null;
  const money = (amount) => "$" + amount.toFixed(2);
  const validQuantity = () => {
    const value = Number(quantityInput.value);
    return Number.isInteger(value) &&
      value >= 1 &&
      value <= 10 &&
      quantityInput.value.trim() !== ""
      ? value
      : null;
  };
  function readHistory() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter(
        (order) =>
          order &&
          typeof order.id === "string" &&
          sizes.includes(order.size) &&
          Number.isInteger(order.quantity) &&
          order.quantity >= 1 &&
          order.quantity <= 10 &&
          order.total === order.quantity * unitPrice &&
          order.status === "SIMULATED",
      );
    } catch {
      return [];
    }
  }
  function drawHistory() {
    historyList.replaceChildren();
    const orders = readHistory();
    if (!orders.length) {
      historyStatus.textContent = "No saved demo orders in this browser yet.";
      return;
    }
    historyStatus.textContent =
      orders.length + " saved demo order(s) found in this browser.";
    for (const order of [...orders].reverse()) {
      const row = document.createElement("li");
      row.textContent =
        "Reference " +
        order.id +
        " · Size " +
        order.size +
        " · Quantity " +
        order.quantity +
        " · Total " +
        money(order.total) +
        " USD · Store " +
        order.version +
        " · SIMULATED";
      historyList.append(row);
    }
  }
  function drawBag({ animateChange = false } = {}) {
    bagItems.replaceChildren();
    bagCount.textContent = bag ? String(bag.quantity) : "0";
    clearBag.disabled = !bag;
    bagTotal.textContent = money(bag ? bag.total : 0);
    checkoutForm.classList.toggle("has-order", Boolean(bag));
    if (bag) {
      const row = document.createElement("li");
      row.textContent =
        "White T-shirt · Size " + bag.size + " · Quantity " + bag.quantity;
      bagItems.append(row);
      bagStatus.textContent = "Demo bag ready. No payment or shipment.";
      if (animateChange) {
        motion?.pulse(bagCount);
        motion?.pulse(bagTotal);
        motion?.confirm(row);
      }
    } else {
      bagStatus.textContent =
        "Your demo bag is empty. Choose a size and quantity.";
    }
  }
  function updatePreview() {
    const qty = validQuantity();
    const nextTotal = qty ? money(qty * unitPrice) : "—";
    if (liveTotal.textContent !== nextTotal) {
      liveTotal.textContent = nextTotal;
      motion?.pulse(liveTotal);
    }
    quantityError.hidden = true;
    quantityInput.removeAttribute("aria-invalid");
  }
  quantityInput.addEventListener("input", updatePreview);
  form.addEventListener("change", () => {
    sizeError.hidden = true;
    for (const input of sizeInputs) input.removeAttribute("aria-invalid");
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = form.querySelector('input[name="size"]:checked');
    const quantity = validQuantity();
    sizeError.hidden = Boolean(selected && sizes.includes(selected.value));
    quantityError.hidden = quantity !== null;
    if (!sizeError.hidden) {
      for (const input of sizeInputs)
        input.setAttribute("aria-invalid", "true");
      sizeInputs[0].focus();
      return;
    }
    if (!quantity) {
      quantityInput.setAttribute("aria-invalid", "true");
      quantityInput.focus();
      return;
    }
    bag = { size: selected.value, quantity, total: quantity * unitPrice };
    checkoutForm.classList.remove("is-confirmed");
    drawBag({ animateChange: true });
    checkoutMessage.textContent =
      "Size, quantity and total ready. Fill in fake demo information and place the order.";
  });
  clearBag.addEventListener("click", () => {
    bag = null;
    drawBag();
    checkoutMessage.textContent = "";
  });
  checkoutForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!bag) {
      checkoutMessage.textContent = "Add a shirt to your demo bag first.";
      return;
    }
    const name = document.querySelector("#demo-name").value.trim();
    const email = document.querySelector("#demo-email").value.trim();
    if (
      !name ||
      !email ||
      !email.includes("@") ||
      !email.split("@")[1]?.includes(".")
    ) {
      checkoutMessage.textContent =
        "Use a fictional name and a valid-looking fake email, such as demo@example.com.";
      return;
    }
    const button = checkoutForm.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const onPages = location.hostname.endsWith(".github.io");
      let id = "ATM-DEMO-" + crypto.randomUUID();
      if (!onPages) {
        const res = await fetch("/api/demo-orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ size: bag.size, quantity: bag.quantity }),
        });
        if (!res.ok) throw new Error("Local SQLite checkout failed.");
        const response = await res.json();
        id = response.id;
      }
      const record = {
        id,
        size: bag.size,
        quantity: bag.quantity,
        total: bag.total,
        version: document.querySelector("main").dataset.storeVersion,
        status: "SIMULATED",
        createdAt: new Date().toISOString(),
      };
      // Never save the fictitious name or email.
      const orders = readHistory();
      orders.push(record);
      localStorage.setItem(storageKey, JSON.stringify(orders));
      checkoutMessage.textContent =
        "Demo order confirmed: " +
        record.id +
        " · Total " +
        money(record.total) +
        " USD. Reload this page to find it in order history. NO PAYMENT / NO SHIPMENT.";
      checkoutForm.classList.add("is-confirmed");
      motion?.confirm(checkoutMessage);
      bag = null;
      drawBag();
      drawHistory();
      motion?.confirm(historyList.querySelector("li"));
    } catch (error) {
      checkoutMessage.textContent =
        "Order not saved: " +
        error.message +
        " This demo needs browser storage; localhost also needs npm start.";
    } finally {
      button.disabled = false;
    }
  });
  updatePreview();
  drawBag();
  drawHistory();
})();
