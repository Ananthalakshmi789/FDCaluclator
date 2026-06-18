const amount = document.getElementById("amount");
const rate = document.getElementById("rate");
const years = document.getElementById("years");

const amountRange = document.getElementById("amountRange");
const rateRange = document.getElementById("rateRange");
const yearRange = document.getElementById("yearRange");

function formatNumber(num){
    return Math.round(num).toLocaleString('en-IN');
}

function calculateFD(){

    let P = parseFloat(amount.value);
    let R = parseFloat(rate.value)/100;
    let T = parseFloat(years.value);

    let maturity = P * Math.pow((1 + R/4),(4*T));
    let returns = maturity - P;

    let percent = (returns/P)*100;

    document.getElementById("investment").innerText =
        formatNumber(P);

    document.getElementById("returns").innerText =
        formatNumber(returns);

    document.getElementById("maturity").innerText =
        formatNumber(maturity);

    document.getElementById("percent").innerText =
        percent.toFixed(2)+"%";

    let deg = (percent/(100+percent))*360;

    document.getElementById("circle").style.background =
    `conic-gradient(
        #1f36b8 0deg,
        #1f36b8 ${deg}deg,
        #b8c0ff ${deg}deg,
        #b8c0ff 360deg
    )`;
}

amountRange.oninput = () =>{
    amount.value = amountRange.value;
    calculateFD();
};

rateRange.oninput = () =>{
    rate.value = rateRange.value;
    calculateFD();
};

yearRange.oninput = () =>{
    years.value = yearRange.value;
    calculateFD();
};

amount.oninput = calculateFD;
rate.oninput = calculateFD;
years.oninput = calculateFD;

calculateFD();