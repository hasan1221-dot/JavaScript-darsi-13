const exchangeRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    UZS: 12800
};

const amountInput = document.getElementById('amount');
const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const convertBtn = document.getElementById('convertBtn');
const resultDiv = document.getElementById('result');

function convertCurrency() {
    const amount = parseFloat(amountInput.value);
    const from = exchangeRates[fromCurrency.value];
    const to = exchangeRates[toCurrency.value];
    const result = (amount / from) * to;
    
    resultDiv.textContent = `Natija: ${amount} ${fromCurrency.value} = ${result.toFixed(2)} ${toCurrency.value}`;
    resultDiv.classList.add('show');
}

convertBtn.addEventListener('click', convertCurrency);
