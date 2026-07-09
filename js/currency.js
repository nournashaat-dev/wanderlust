/*************************START CURRENCY CONVERTER******************** */
let currencyFromSelect = document.getElementById("currency-from");
let currencyToSelect = document.getElementById("currency-to");
let currencyAmountInput = document.getElementById("currency-amount");
let convertBtn = document.getElementById("convert-btn");
async function getExchangeRate(fromCurrency, toCurrency, amount) {
  try {
    let req = await fetch(
      `https://v6.exchangerate-api.com/v6/9e5e6b1ed64c810eebf16346/pair/${fromCurrency}/${toCurrency}/${amount}`,

      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      },
    );

    // Check req done without any error
    if (!req.ok) {
      console.log("Api error : " + req.status);
      return;
    }
    let result = await req.json();

    displayConversionResult(result, fromCurrency, toCurrency, amount);
    //console.log(result);
  } catch (error) {
    console.log(error);
  }
}

/**************DISPLAY CONVERSION RESULT************** */
function displayConversionResult(result, fromCurrency, toCurrency, amount) {
  let box = `<div class="conversion-display">
                <div class="conversion-from">
                  <span class="amount">${amount}</span>
                  <span class="currency-code">${fromCurrency}</span>
                </div>
                <div class="conversion-equals">
                  <i class="fa-solid fa-equals"></i>
                </div>
                <div class="conversion-to">
                  <span class="amount">${result.conversion_result.toFixed(2)}</span>
                  <span class="currency-code">${toCurrency}</span>
                </div>
              </div>
              <div class="exchange-rate-info">
                <p>1 ${fromCurrency} = ${result.conversion_rate} ${toCurrency}</p>
              </div>`;

  document.getElementById("currency-result").innerHTML = box;
}

/**************CONVERT BUTTON************** */
convertBtn.addEventListener("click", function () {
  let fromCurrency = currencyFromSelect.value;
  let toCurrency = currencyToSelect.value;
  let amount = currencyAmountInput.value;

  getExchangeRate(fromCurrency, toCurrency, amount);
});
/***********************END CURRENCY CONVERTER********************* */

/**************QUICK CONVERT (POPULAR CURRENCIES)************** */
let popularCodes = ["EUR", "GBP", "EGP", "AED", "SAR", "JPY", "CAD", "INR"];
let popularNames = {
  EUR: "Euro",
  GBP: "British Pound",
  EGP: "Egyptian Pound",
  AED: "UAE Dirham",
  SAR: "Saudi Riyal",
  JPY: "Japanese Yen",
  CAD: "Canadian Dollar",
  INR: "Indian Rupee",
};
let popularFlags = {
  EUR: "eu",
  GBP: "gb",
  EGP: "eg",
  AED: "ae",
  SAR: "sa",
  JPY: "jp",
  CAD: "ca",
  INR: "in",
};

async function getPopularRates() {
  try {
    let req = await fetch(
      `https://v6.exchangerate-api.com/v6/9e5e6b1ed64c810eebf16346/latest/USD`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      },
    );

    if (!req.ok) {
      console.log("Api error : " + req.status);
      return;
    }
    let result = await req.json();
    // console.log(result);

    displayPopularRates(result.conversion_rates);
  } catch (error) {
    console.log(error);
  }
}

function displayPopularRates(rates) {
  let box = "";

  for (let i = 0; i < popularCodes.length; i++) {
    let code = popularCodes[i];
    let flagCode = popularFlags[code];
    let rateValue = rates[code].toFixed(4);

    box += `<div class="popular-currency-card">
              <img
                src="https://flagcdn.com/w40/${flagCode}.png"
                alt="${code}"
                class="flag"
              />
              <div class="info">
                <div class="code">${code}</div>
                <div class="name">${popularNames[code]}</div>
              </div>
              <div class="rate">${rateValue}</div>
            </div>`;
  }

  document.getElementById("popular-currencies").innerHTML = box;
}

let currencyBtn = document.getElementById("currency-btn");
currencyBtn.addEventListener("click", function () {
  getPopularRates();
});
