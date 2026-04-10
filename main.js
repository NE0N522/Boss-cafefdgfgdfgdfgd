'use strict'
import { fetchMenu } from "./api.js";

const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

let menuData = {};
let cart = [];

const initUser = () => {
    const user = tg.initDataUnsafe?.user;
    if (user) {
        document.getElementById('user-greeting').innerHTML = `Привет, <b>${user.first_name}</b>! Что будешь сегодня? ☕`;
    }
};

window.addToCart = (item) => {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    updateCartBar();
}

const updateCartBar = () => {
    const bar = document.getElementById('cart-bar');
    if (cart.length === 0) {
        bar.classList.add('hidden');
        return;
    }

    const totalItems = cart.reduce((sum, i) => sum + (i.quantity || 1), 0);
    const totalPrice = cart.reduce((sum, i) => sum + i.price * (i.quantity || 1), 0);

    document.getElementById('cart-count').textContent = `${totalItems} товаров`;
    document.getElementById('cart-total').textContent = `${totalPrice} som`;
    bar.classList.remove('hidden');
};

const renderCategories = () => {
    const container = document.getElementById('categories');
    const cats = [
        { key: 'coffee', name: '☕ Кофе' },
        { key: 'tea', name: '🫖 Чай' },
        { key: 'dessert', name: '🍰 Десерты' }
    ];

    container.innerHTML = cats.map(cat => `
        <div onclick="window.filterCategory('${cat.key}', this)"
            class="category-tab">${cat.name}</div>
    `).join('');
};

window.filterCategory = (key, elm) => {
    document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
    elm.classList.add('active');

    const container = document.getElementById('menu-list');
    const items = menuData[key] || [];

    container.innerHTML = items.map(item => `
            <div class="menu-card cursor-pointer" onclick='addToCart(${JSON.stringify(item)})'>
                <img src="${item.image}" alt="${item.title}">
                <div class="p-4">
                    <div class="font-medium text-lg leading-tight">${item.title}</div>
                    <div class="text-sm opacity-70 line-clamp-2">${item.description}</div>
                    <div class="flex justify-between items-center mt-4">
                        <span class="text-2xl font-bold">${item.price} som</span>
                        <span class="bg-[var(--tg-theme-button-color)] text-white text-2xl w-9 h-9 flex items-center justify-center rounded-2xl">+</span>
                    </div>
                </div>
            </div>
    `).join('');
};

window.showOrderModal = () => {
    const modal = document.getElementById('order-modal');
    const itemsContainer = document.getElementById('modal-cart-items');
    let html = '';
    let total = 0;

    cart.forEach(item => {
        const qty = item.quantity || 1;
        const sum = item.price * qty;
        total += sum;
        html += `
            <div class="flex justify-between">
                <div>${item.title} × ${qty}</div>
                <div>${sum} som</div>
            </div>`;
    });

    itemsContainer.innerHTML = html;
    document.getElementById('modal-total').textContent = `${total} som`;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
};

window.hideOrderModal = () => {
    const modal = document.getElementById('order-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

window.placeOrder = () => {
    alert("Заказ оформлен!\n\nСпасибо! Ваш заказ принят.\nКурьер приедет через 10–15 минут.");
    cart = [];
    updateCartBar();
    hideOrderModal();
    if (tg.MainButton) tg.MainButton.hide();
}

window.onload = async () => {
    initUser();
    renderCategories();
    const data = await fetchMenu();
    if (data) {
        menuData = data;
        const firstTab = document.querySelector('.category-tab');
        if (firstTab) filterCategory('coffee', firstTab);
    } else {
        document.getElementById('menu-list').innerHTML = `<p class="col-span-2 text-center py-10 opacity-70">Ошибка загрузки API</p>`;
    }
};