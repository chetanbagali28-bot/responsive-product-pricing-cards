// Monthly / yearly billing switch
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");
const billingCaption = document.getElementById("billing-caption");

function setBillingPeriod(period) {
  const isMonthly = period === "monthly";

  prices.forEach((price) => {
    price.textContent = Number(price.dataset[period]).toLocaleString("en-IN");
  });

  units.forEach((unit) => {
    unit.textContent = isMonthly ? "per month" : "per year";
  });

  monthlyButton.classList.toggle("active", isMonthly);
  yearlyButton.classList.toggle("active", !isMonthly);
  monthlyButton.setAttribute("aria-pressed", String(isMonthly));
  yearlyButton.setAttribute("aria-pressed", String(!isMonthly));

  billingCaption.textContent = isMonthly
    ? "Billed monthly. Change plans any time."
    : "Billed annually. That's 20% less than paying monthly for 12 months.";
}

monthlyButton.addEventListener("click", () => setBillingPeriod("monthly"));
yearlyButton.addEventListener("click", () => setBillingPeriod("yearly"));

// Keep the call-to-action interactive for this front-end demo.
const toast = document.getElementById("toast");
let toastTimer;

document.querySelectorAll(".plan-button").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const planName = button.closest(".pricing-card").querySelector("h2").textContent;
    toast.textContent = `${planName} plan selected — connect your signup or checkout flow here.`;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3000);
  });
});

// Start with monthly pricing selected.
setBillingPeriod("monthly");
