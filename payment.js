// Demo-only checkout: nothing is charged, and card details are never stored or sent anywhere.
function getOrder() {
    return {
        date: sessionStorage.getItem('date'),
        duration: sessionStorage.getItem('duration'),
        guests: sessionStorage.getItem('guests'),
        shoePairs: parseInt(sessionStorage.getItem('shoePairs') || '0'),
        shoeTotal: parseFloat(sessionStorage.getItem('shoeTotal') || '0')
    };
}

function orderRows(order) {
    if (!order.date && !order.duration) {
        return [];
    }
    return [
        ['Date', order.date || '-'],
        ['Duration', order.duration || '-'],
        ['Guests', order.guests || '-'],
        ['Shoe rental', order.shoePairs ? `${order.shoePairs} pair(s)` : 'None']
    ];
}

function renderSummary(container) {
    const order = getOrder();
    const rows = orderRows(order);
    const body = rows.length
        ? rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')
        : '<tr><td colspan="2">No reservation details yet.</td></tr>';
    container.innerHTML =
        `<table>${body}</table><p class="total"><span>Total due</span><span>$${order.shoeTotal.toFixed(2)}</span></p>`;
}

function showError(message) {
    document.getElementById('payment-error').textContent = message;
}

function finishPayment(method, detail) {
    sessionStorage.setItem('payment', JSON.stringify({ method, detail }));
    window.location.href = 'confirmation.html';
}

function setupCardForm() {
    const form = document.getElementById('payment-form');
    const number = document.getElementById('cardNumber');

    number.addEventListener('input', () => {
        const digits = number.value.replace(/\D/g, '').slice(0, 16);
        number.value = digits.replace(/(.{4})/g, '$1 ').trim();
    });

    form.addEventListener('submit', event => {
        event.preventDefault();
        const name = document.getElementById('cardName').value.trim();
        const digits = number.value.replace(/\D/g, '');
        const expiry = document.getElementById('expiry').value.trim();
        const cvv = document.getElementById('cvv').value.trim();

        const match = expiry.match(/^(\d{1,2})\/(\d{4})$/);
        const month = match ? parseInt(match[1]) : 0;
        const year = match ? parseInt(match[2]) : 0;
        const now = new Date();
        const expired = year < now.getFullYear() ||
            (year === now.getFullYear() && month < now.getMonth() + 1);

        if (!name) return showError("Enter the cardholder's name.");
        if (digits.length !== 16) return showError('Card number must be 16 digits.');
        if (!match || month < 1 || month > 12) return showError('Expiry must look like 05/2028.');
        if (expired) return showError('This card has expired.');
        if (!/^\d{3,4}$/.test(cvv)) return showError('CVV must be 3 or 4 digits.');

        finishPayment('Card', `ending in ${digits.slice(-4)}`);
    });
}

function setupFlamesForm() {
    document.getElementById('payment-form').addEventListener('submit', event => {
        event.preventDefault();
        const uin = document.getElementById('userName').value.trim();
        if (!/^\d{9}$/.test(uin)) return showError('UIN must be 9 digits.');
        finishPayment('Flames Fare', `UIN ending in ${uin.slice(-3)}`);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const summary = document.getElementById('order-summary');
    if (summary) renderSummary(summary);
    if (document.body.dataset.pay === 'card') setupCardForm();
    if (document.body.dataset.pay === 'flames') setupFlamesForm();
});
