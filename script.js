
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");
const prices = document.querySelectorAll(".amount");
const units = document.querySelectorAll(".unit");
const message = document.getElementById("message");

function setPeriod(period) {
  prices.forEach(price => {
    price.textContent = Number(price.dataset[period])
      .toLocaleString("en-IN");
  });

  units.forEach(unit => {
    unit.textContent =
      period === "monthly" ? "per month" : "per year";
  });

  monthlyButton.classList.toggle("active", period === "monthly");
  yearlyButton.classList.toggle("active", period === "yearly");

  monthlyButton.setAttribute(
    "aria-pressed", String(period === "monthly")
  );

  yearlyButton.setAttribute(
    "aria-pressed", String(period === "yearly")
  );
}

monthlyButton.addEventListener("click", () => {
  setPeriod("monthly");
});

yearlyButton.addEventListener("click", () => {
  setPeriod("yearly");
});

document.querySelectorAll(".choose").forEach(button => {
  button.addEventListener("click", () => {
    const plan = button.closest(".card").querySelector("h2").textContent;
    message.textContent = plan + " plan selected! This is a demo.";
  });
});

setPeriod("monthly");
