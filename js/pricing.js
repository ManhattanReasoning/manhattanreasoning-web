(() => {
  const shared = document.querySelector("#shared");
  const dedicated = document.querySelector("#dedicated");
  const membership = document.querySelector("#membership");
  const membershipUrl = membership.href;
  const inquiry = document.querySelector("#inquiry");
  function estimate() {
    const items = ["Standard"];
    const count = Number(shared.value);
    const reserved = Number(dedicated.value);
    const total = 25 + 25 * count + 75 * reserved;
    if (count) items.push(count + " extra shared board" + (count === 1 ? "" : "s"));
    if (reserved) items.push(reserved + " dedicated board" + (reserved === 1 ? "" : "s"));
    const plan = items.join(" + ");
    document.querySelector("#configuration").textContent = plan;
    document.querySelector("#capacity").textContent = count
      ? (count + 1) + " shared boards at once · Unlimited shared hours"
      : "1 shared board · 10 shared hours";
    document.querySelector("#total").value = "$" + total;
    const split = document.querySelector("#split");
    split.hidden = !count || !reserved;
    split.textContent = `${25 + 25 * count}/mo online plus ${75 * reserved}/mo for dedicated boards by request.`;
    membership.hidden = reserved > 0 && count === 0;
    membership.textContent = count ? "Continue with shared boards" : "Review Standard";
    membership.href = count ? membershipUrl + "?extra_shared_boards=" + count : membershipUrl;
    inquiry.hidden = reserved === 0;
    inquiry.textContent = count ? "Contact us for dedicated boards" : "Contact us";
    inquiry.href =
      "mailto:hello@manhattanreasoning.com?subject=" + encodeURIComponent("FPGA access — " + plan);
  }
  for (const stepper of document.querySelectorAll(".estimate .stepper")) {
    const quantity = stepper.querySelector("output");
    const [less, more] = stepper.querySelectorAll("button");
    function adjust(delta) {
      quantity.value = Math.max(0, Number(quantity.value) + delta);
      less.disabled = quantity.value === "0";
      if (quantity === shared) more.disabled = Number(quantity.value) >= 6;
      estimate();
    }
    less.addEventListener("click", () => adjust(-1));
    more.addEventListener("click", () => adjust(1));
  }
  window.addEventListener("pageshow", estimate);
  estimate();
})();
