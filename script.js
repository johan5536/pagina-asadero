let cart = [];

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    updateCartUI();
    showToast(`✓ ${name} agregado al carrito`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
}

function getTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function updateCartUI() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll('#cart-count, #cart-count-header');
    badges.forEach(badge => {
        badge.textContent = count;
        if (count > 0) {
            badge.classList.remove('bump');
            void badge.offsetWidth;
            badge.classList.add('bump');
        }
    });
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    if (!cartItems) return;
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-on-surface-variant text-center py-lg">Tu carrito está vacío</p>';
    } else {
        let html = '';
        cart.forEach((item, i) => {
            html += `
                <div class="flex items-center justify-between py-sm border-b border-outline-variant/10">
                    <div class="flex-1">
                        <p class="font-label-lg">${item.name}</p>
                        <p class="text-label-sm text-on-surface-variant">$${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <button onclick="updateQuantity(${i}, -1)" class="w-7 h-7 rounded-full bg-surface-container-higher flex items-center justify-center text-sm font-bold hover:bg-surface-container-high transition-colors">−</button>
                        <span class="font-label-lg w-6 text-center">${item.quantity}</span>
                        <button onclick="updateQuantity(${i}, 1)" class="w-7 h-7 rounded-full bg-surface-container-higher flex items-center justify-center text-sm font-bold hover:bg-surface-container-high transition-colors">+</button>
                    </div>
                </div>
            `;
        });
        cartItems.innerHTML = html;
    }
    if (cartTotal) {
        cartTotal.textContent = `$${getTotal().toFixed(2)}`;
    }
}

function checkout() {
    if (cart.length === 0) {
        showToast('❌ No hay nada para pedir');
    } else {
        cart = [];
        updateCartUI();
        closeModal('cart-modal');
        showToast('✅ ¡Pedido realizado con éxito!');
    }
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }, 10);
}

function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
    document.body.style.overflow = '';
}

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    // Observe scroll animations
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Open modal buttons
    document.querySelectorAll('[data-open-modal]').forEach(btn => {
        btn.addEventListener('click', () => openModal(btn.dataset.openModal));
    });

    // Close modal buttons
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    // Click outside to close
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
                document.body.style.overflow = '';
            }
        });
    });

    // Scroll to section buttons
    document.querySelectorAll('[data-scroll-to]').forEach(btn => {
        btn.addEventListener('click', () => scrollToSection(btn.dataset.scrollTo));
    });

    // Registration form submit
    document.getElementById('register-form')?.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('¡Inscripción exitosa! Te contactaremos pronto con nuestras ofertas especiales.');
        closeModal('register-modal');
        this.reset();
    });

    // Cart toggle
    document.querySelectorAll('#cart-btn, #cart-btn-header').forEach(btn => {
        btn?.addEventListener('click', () => openModal('cart-modal'));
    });
    document.getElementById('close-cart')?.addEventListener('click', () => closeModal('cart-modal'));

    // Initialize cart display
    updateCartUI();
});
