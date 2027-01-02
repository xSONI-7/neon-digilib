/* ============================================================
   NEON DIGILIB — Main Script (Final)
   Cart + Account + Transaction History, Search, Fine, Contact
   ============================================================ */

let cart = [];
let history = [];

function loadStorage() {
    const savedCart = localStorage.getItem('neonCart');
    if (savedCart) cart = JSON.parse(savedCart);
    const savedHist = localStorage.getItem('neonHistory');
    if (savedHist) history = JSON.parse(savedHist);
    updateCartUI();
    renderHistory();
}

function saveStorage() {
    localStorage.setItem('neonCart', JSON.stringify(cart));
    localStorage.setItem('neonHistory', JSON.stringify(history));
}

function addToCart(title, price) {
    const existing = cart.find(item => item.title === title);
    if (existing) existing.qty++;
    else cart.push({ title, price, qty: 1 });
    saveStorage();
    updateCartUI();
    showToast(`"${title}" added to cart`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveStorage();
    updateCartUI();
}

function clearCart() {
    cart = [];
    saveStorage();
    updateCartUI();
    showToast('Cart cleared', 'warning');
}

function updateCartUI() {
    const countEl = document.getElementById('cartCount');
    const listEl = document.getElementById('cartList');
    const totalEl = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
    if (countEl) countEl.textContent = totalItems;

    if (listEl) {
        if (cart.length === 0) {
            listEl.innerHTML = '<p class="text-neon-muted text-center py-4">Your cart is empty.</p>';
        } else {
            listEl.innerHTML = cart.map((item, i) => `
                <div class="d-flex justify-content-between align-items-center border-bottom border-neon pb-2 mb-2">
                    <div>
                        <div class="fw-semibold text-white">${item.title}</div>
                        <small class="text-neon-muted">${item.price} ETB × ${item.qty}</small>
                    </div>
                    <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${i})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            `).join('');
        }
    }

    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    if (totalEl) totalEl.textContent = total.toFixed(2) + ' ETB';
}

function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'warning');
        return;
    }
    const method = document.querySelector('input[name="payMethod"]:checked');
    const methodName = method ? method.value : 'Not selected';
    const accInput = document.getElementById('accountNumber');
    const accNumber = accInput ? accInput.value.trim() : '';

    if (accNumber.length < 5) {
        showToast('Please enter a valid account number (min 5 digits).', 'danger');
        return;
    }

    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const now = new Date().toLocaleString();

    // Save to history
    history.unshift({
        date: now,
        items: cart.map(i => `${i.title} x${i.qty}`).join(', '),
        total: total.toFixed(2),
        method: methodName,
        account: accNumber
    });

    alert(`✅ Transaction Complete!\n\nAccount: ${accNumber}\nPayment method: ${methodName}\nTotal: ${total.toFixed(2)} ETB\n\nThank you for using Neon DigiLib!`);

    cart = [];
    saveStorage();
    updateCartUI();
    renderHistory();

    if (accInput) accInput.value = '';
}

function renderHistory() {
    const histEl = document.getElementById('historyList');
    if (!histEl) return;
    if (history.length === 0) {
        histEl.innerHTML = '<p class="text-neon-muted small text-center py-2">No transactions yet.</p>';
        return;
    }
    histEl.innerHTML = history.slice(0, 5).map(h => `
        <div class="border-bottom border-neon pb-2 mb-2 small">
            <div class="text-neon-cyan">${h.date}</div>
            <div class="text-white">${h.items}</div>
            <div class="text-neon-gold">${h.total} ETB · ${h.method} · Acc: ${h.account}</div>
        </div>
    `).join('');
}

function showToast(msg, type = 'success') {
    const toastEl = document.getElementById('liveToast');
    const msgEl = document.getElementById('toastMessage');
    if (!toastEl) return;
    msgEl.textContent = msg;
    toastEl.className = `toast align-items-center text-bg-${type} border-0`;
    bootstrap.Toast.getOrCreateInstance(toastEl).show();
}

function searchBooks() {
    const input = document.getElementById('searchInput');
    if (!input) return;
    const filter = input.value.toLowerCase();
    const cards = document.querySelectorAll('.book-item');
    let visible = 0;
    cards.forEach(card => {
        const t = card.dataset.title.toLowerCase();
        const a = card.dataset.author.toLowerCase();
        if (t.includes(filter) || a.includes(filter)) {
            card.classList.remove('d-none'); visible++;
        } else card.classList.add('d-none');
    });
    const noResult = document.getElementById('noResult');
    if (noResult) noResult.classList.toggle('d-none', visible > 0);
    const countEl = document.getElementById('resultCount');
    if (countEl) countEl.textContent = `${visible} book(s) found`;
}

function calculateFine() {
    const daysInput = document.getElementById('lateDays');
    const resultEl = document.getElementById('fineResult');
    if (!daysInput || !resultEl) return;
    const days = parseInt(daysInput.value) || 0;
    resultEl.textContent = (days * 5).toFixed(2) + ' ETB';
}

function validateContactForm(event) {
    event.preventDefault();
    const name = document.getElementById('fullName');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const subject = document.getElementById('subject');
    const alertBox = document.getElementById('formAlert');

    alertBox.classList.add('d-none');

    if (name.value.trim().length < 3) {
        showFormMessage('Please enter your full name (min 3 characters).', 'danger');
        return false;
    }
    if (!email.value.includes('@') || !email.value.includes('.')) {
        showFormMessage('Please enter a valid email address.', 'danger');
        return false;
    }
    if (message.value.trim().length < 10) {
        showFormMessage('Message must be at least 5 characters.', 'danger');
        return false;
    }

    // Fill success modal
    document.getElementById('successName').textContent =
        `Thanks ${name.value.trim()}! Your message has been received.`;
    document.getElementById('successSubject').textContent =
        `Subject: ${subject.value}`;

    const successModal = new bootstrap.Modal(document.getElementById('successModal'));
    successModal.show();

    document.getElementById('contactForm').reset();
    return true;
}

function showFormMessage(text, type) {
    const alertBox = document.getElementById('formAlert');
    const msgBox = document.getElementById('formMessage');
    alertBox.classList.remove('d-none');
    msgBox.textContent = text;
    alertBox.className = `alert alert-${type}`;
}

function showWelcome() {
    const el = document.getElementById('welcomeMessage');
    if (!el) return;
    const h = new Date().getHours();
    el.textContent = h < 12 ? 'Good morning! Welcome to Neon DigiLib.' : h < 18 ? 'Good afternoon! Welcome to Neon DigiLib.' : 'Good evening! Welcome to Neon DigiLib.';
}

document.addEventListener('DOMContentLoaded', () => {
    loadStorage();
    showWelcome();
    const s = document.getElementById('searchInput');
    if (s) s.addEventListener('keyup', searchBooks);
    const l = document.getElementById('lateDays');
    if (l) l.addEventListener('input', calculateFine);
    const c = document.getElementById('contactForm');
    if (c) c.addEventListener('submit', validateContactForm);
});
