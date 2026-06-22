function calculateDCF(cashflows, discountrate, terminalvalue, numberofyears) {
    const r = discountrate / 100;
    let dcf = 0;

    for (let i = 0; i < numberofyears; i++) {
        const year = i + 1;
        const cf = cashflows[i] != null ? cashflows[i] : 0;
        dcf += cf / Math.pow(1 + r, year);
    }

    dcf += terminalvalue / Math.pow(1 + r, numberofyears);
    return dcf;
}

function parseCashFlows(text) {
    return String(text)
        .trim()
        .split(/[,;\s]+/)
        .filter(Boolean)
        .map(s => Number(s));
}

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('dcfForm');
    const resultEl = document.getElementById('result');

    if (!form || !resultEl) return;

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const mode = (document.getElementById('mode') || {}).value || 'single';
        const cashflowsText = document.getElementById('cashflows').value;
        const discountRateText = document.getElementById('discountrate').value;
        const numberOfYearsText = document.getElementById('numberofyears').value;
        const terminalValueText = document.getElementById('terminalvalue').value;

        let cashflows = [];
        const discountrate = parseFloat(discountRateText);
        const numberofyears = parseInt(numberOfYearsText, 10);
        const terminalvalue = parseFloat(terminalValueText);

        if (mode === 'series') {
            cashflows = parseCashFlows(cashflowsText);
        } else if (mode === 'single') {
            const v = Number(cashflowsText.trim());
            cashflows = [v];
        } else if (mode === 'growing') {
            const start = parseFloat(document.getElementById('growStart').value);
            const inc = parseFloat(document.getElementById('growIncrement').value);
            if (isNaN(start) || isNaN(inc)) {
                resultEl.textContent = 'Enter valid start and increment for growing mode.';
                return;
            }
            cashflows = Array.from({length: numberofyears}, (_,i) => start + inc * i);
        }

        // Validation
        if (cashflows.length === 0 || cashflows.some(isNaN) || isNaN(discountrate) || isNaN(numberofyears) || isNaN(terminalvalue) || numberofyears <= 0) {
            resultEl.textContent = 'Please enter valid numbers for all fields.';
            return;
        }

        if (cashflows.length === 1 && numberofyears > 1) {
            cashflows = Array(numberofyears).fill(cashflows[0]);
        }

        if (cashflows.length !== numberofyears) {
            resultEl.textContent = `Enter either one cashflow or ${numberofyears} cashflow values.`;
            return;
        }

        const calculated = calculateDCF(cashflows, discountrate, terminalvalue, numberofyears);
        resultEl.textContent = Number.isFinite(calculated) ? calculated.toFixed(2) : 'Calculation error';
    });
});


