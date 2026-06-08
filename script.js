let currentLang = 'en';
let cart = [];
let orders = [];

function initWebsite() {
  loadCart();
  loadOrders();
  updateCartBadge();
  updateLanguage();

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  if (currentPage === 'index.html' || currentPage === '') {
    renderFeaturedProducts();
  } else if (currentPage === 'shop.html') {
    renderAllProducts();
  } else if (currentPage === 'cart.html') {
    renderCart();
  } else if (currentPage === 'product.html') {
    renderProductDetail();
  } else if (currentPage === 'account.html') {
    renderAccount();
  }

  injectChatWidget();
}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'zh' : 'en';
  localStorage.setItem('lang', currentLang);
  updateLanguage();

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  if (currentPage === 'index.html' || currentPage === '') renderFeaturedProducts();
  else if (currentPage === 'shop.html') renderAllProducts();
  else if (currentPage === 'cart.html') renderCart();
  else if (currentPage === 'product.html') renderProductDetail();
  else if (currentPage === 'account.html') renderAccount();
}

function updateLanguage() {
  const savedLang = localStorage.getItem('lang');
  if (savedLang) currentLang = savedLang;

  document.querySelectorAll('[data-lang-en]').forEach(el => {
    el.textContent = currentLang === 'en' ? el.dataset.langEn : el.dataset.langZh;
  });

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) langBtn.textContent = currentLang === 'en' ? 'EN' : '中文';
}

function productCardHTML(product) {
  return `
    <div class="product-card" data-testid="product-card-${product.id}" onclick="goToProduct('${product.id}')">
      <div class="product-image-wrapper">
        <img src="${product.imageUrl}" alt="${currentLang === 'en' ? product.nameEn : product.nameZh}" class="product-image" />
        ${product.isLimited ? `<span class="limited-badge" data-testid="limited-badge-${product.id}">${currentLang === 'en' ? 'LIMITED' : '限量'}</span>` : ''}
      </div>
      <div class="product-info">
        <p class="product-family">${currentLang === 'en' ? product.family.en : product.family.zh}</p>
        <h3 class="product-name" data-testid="product-name-${product.id}">${currentLang === 'en' ? product.nameEn : product.nameZh}</h3>
        <p class="product-description">${currentLang === 'en' ? product.descriptionEn.split('.')[0] + '.' : product.descriptionZh.split('。')[0] + '。'}</p>
        <div class="product-footer">
          <span class="product-price" data-testid="product-price-${product.id}">NT$ ${product.price.toLocaleString()}</span>
          <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart('${product.id}')" data-testid="add-to-cart-${product.id}">${currentLang === 'en' ? 'Add to Cart' : '加入購物車'}</button>
        </div>
      </div>
    </div>
  `;
}

function goToProduct(productId) {
  window.location.href = `product.html?id=${productId}`;
}

function renderFeaturedProducts() {
  const container = document.getElementById('featured-products');
  if (!container) return;
  const featured = productsData.filter(p => p.isLimited).slice(0, 3);
  const regular = productsData.filter(p => !p.isLimited).slice(0, 3);
  container.innerHTML = [...featured, ...regular].map(productCardHTML).join('');
}

function renderAllProducts() {
  const container = document.getElementById('all-products');
  if (!container) return;
  container.innerHTML = productsData.map(productCardHTML).join('');
}

function renderProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const product = productsData.find(p => p.id === productId);
  const container = document.getElementById('product-detail');
  if (!container || !product) {
    if (container) container.innerHTML = `<p style="text-align:center; padding: 4rem;">${currentLang === 'en' ? 'Product not found' : '找不到商品'}</p>`;
    return;
  }

  document.title = `${currentLang === 'en' ? product.nameEn : product.nameZh} - RenzScents`;

  const t = (en, zh) => currentLang === 'en' ? en : zh;
  const name = t(product.nameEn, product.nameZh);

  container.innerHTML = `
    <div class="product-detail-grid">
      <div class="product-detail-image-wrapper">
        <img src="${product.imageUrl}" alt="${name}" class="product-detail-image" data-testid="product-detail-image" />
        ${product.isLimited ? `<span class="limited-badge-large" data-testid="limited-badge-detail">${t('LIMITED EDITION', '限量版')}</span>` : ''}
      </div>
      <div class="product-detail-info">
        <p class="product-detail-family" data-testid="product-family">${t(product.family.en, product.family.zh)}</p>
        <h1 class="product-detail-name" data-testid="product-detail-name">${name}</h1>
        <p class="product-detail-volume" data-testid="product-volume">${product.volume}</p>
        <div class="product-detail-price" data-testid="product-detail-price">NT$ ${product.price.toLocaleString()}</div>

        <p class="product-detail-description" data-testid="product-detail-description">${t(product.descriptionEn, product.descriptionZh)}</p>

        <div class="product-stats">
          <div class="stat-row">
            <span class="stat-label">${t('Longevity', '持久度')}</span>
            <span class="stat-value" data-testid="stat-longevity">${t(product.longevity.en, product.longevity.zh)}</span>
          </div>
          <div class="stat-bar"><div class="stat-fill" style="width: ${product.longevity.score}%"></div></div>

          <div class="stat-row">
            <span class="stat-label">${t('Sillage', '擴散度')}</span>
            <span class="stat-value" data-testid="stat-sillage">${t(product.sillage.en, product.sillage.zh)}</span>
          </div>
          <div class="stat-bar"><div class="stat-fill" style="width: ${product.sillage.score}%"></div></div>

          <div class="stat-row">
            <span class="stat-label">${t('Best For', '最佳場合')}</span>
            <span class="stat-value" data-testid="stat-occasion">${t(product.occasion.en, product.occasion.zh)}</span>
          </div>
        </div>

        <div class="notes-pyramid" data-testid="notes-pyramid">
          <h3 class="notes-title">${t('Fragrance Notes', '香氣金字塔')}</h3>
          <div class="notes-layer top-notes">
            <span class="notes-label">${t('Top Notes', '前調')}</span>
            <span class="notes-list" data-testid="top-notes">${t(product.notes.top.en, product.notes.top.zh).join(' · ')}</span>
          </div>
          <div class="notes-layer heart-notes">
            <span class="notes-label">${t('Heart Notes', '中調')}</span>
            <span class="notes-list" data-testid="heart-notes">${t(product.notes.heart.en, product.notes.heart.zh).join(' · ')}</span>
          </div>
          <div class="notes-layer base-notes">
            <span class="notes-label">${t('Base Notes', '基調')}</span>
            <span class="notes-list" data-testid="base-notes">${t(product.notes.base.en, product.notes.base.zh).join(' · ')}</span>
          </div>
        </div>

        <div class="product-detail-actions">
          <button class="btn-primary btn-large" onclick="addToCart('${product.id}')" data-testid="detail-add-to-cart">${t('Add to Cart', '加入購物車')}</button>
          <a href="shop.html" class="btn-secondary btn-large" data-testid="back-to-shop">${t('Back to Shop', '返回商品')}</a>
        </div>
      </div>
    </div>
  `;
}

function addToCart(productId) {
  const product = productsData.find(p => p.id === productId);
  if (!product) return;
  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) existingItem.quantity++;
  else cart.push({ ...product, quantity: 1 });
  saveCart();
  updateCartBadge();
  showToast(currentLang === 'en' ? 'Added to cart!' : '已加入購物車！');
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
  renderCart();
}

function updateQuantity(productId, change) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) removeFromCart(productId);
  else { saveCart(); renderCart(); }
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const emptyMsg = document.getElementById('empty-cart');
  const cartContent = document.getElementById('cart-content');
  if (!container) return;

  if (cart.length === 0) {
    if (emptyMsg) emptyMsg.style.display = 'block';
    if (cartContent) cartContent.style.display = 'none';
    return;
  }
  if (emptyMsg) emptyMsg.style.display = 'none';
  if (cartContent) cartContent.style.display = 'block';

  container.innerHTML = cart.map(item => `
    <div class="cart-item" data-testid="cart-item-${item.id}">
      <img src="${item.imageUrl}" alt="${currentLang === 'en' ? item.nameEn : item.nameZh}" class="cart-item-image" />
      <div class="cart-item-info">
        <h4 class="cart-item-name" data-testid="cart-item-name-${item.id}">${currentLang === 'en' ? item.nameEn : item.nameZh}</h4>
        <p class="cart-item-price" data-testid="cart-item-price-${item.id}">NT$ ${item.price.toLocaleString()}</p>
      </div>
      <div class="cart-item-controls">
        <button onclick="updateQuantity('${item.id}', -1)" class="qty-btn" data-testid="decrease-qty-${item.id}">-</button>
        <span class="qty-display" data-testid="quantity-${item.id}">${item.quantity}</span>
        <button onclick="updateQuantity('${item.id}', 1)" class="qty-btn" data-testid="increase-qty-${item.id}">+</button>
      </div>
      <button onclick="removeFromCart('${item.id}')" class="btn-remove" data-testid="remove-item-${item.id}">${currentLang === 'en' ? 'Remove' : '移除'}</button>
    </div>
  `).join('');
  updateCartSummary();
}

function updateCartSummary() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= 3000 ? 0 : 150;
  const total = subtotal + shipping;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('cart-subtotal', `NT$ ${subtotal.toLocaleString()}`);
  set('cart-shipping', shipping === 0 ? (currentLang === 'en' ? 'FREE' : '免運') : `NT$ ${shipping}`);
  set('cart-total', `NT$ ${total.toLocaleString()}`);
}

function proceedToCheckout() {
  document.getElementById('checkout-section').style.display = 'block';
  document.getElementById('cart-section').style.display = 'none';
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('user-name', userData.name);
  set('user-email', userData.email);
  set('user-phone', userData.phone);
  set('user-address', currentLang === 'en' ? userData.address.en : userData.address.zh);
  set('user-payment', userData.paymentDetails);
  updateCartSummary();
}

function confirmPurchase() {
  // Generate order with tracking
  const orderNumber = 'RZ-' + Date.now().toString().slice(-8);
  const trackingNumber = 'TW' + Math.floor(100000000 + Math.random() * 900000000);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= 3000 ? 0 : 150;
  const total = subtotal + shipping;
  const carrier = carriers[Math.floor(Math.random() * carriers.length)];
  const now = new Date();
  const estDelivery = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);

  const order = {
    orderNumber,
    trackingNumber,
    status: 'processing',
    statusHistory: [
      { status: 'placed', date: now.toISOString(), location: currentLang === 'en' ? 'Order received' : '訂單已收到' },
      { status: 'processing', date: now.toISOString(), location: currentLang === 'en' ? 'Warehouse, Taipei' : '臺北倉庫' }
    ],
    items: cart.map(i => ({ id: i.id, nameEn: i.nameEn, nameZh: i.nameZh, price: i.price, quantity: i.quantity, imageUrl: i.imageUrl })),
    subtotal,
    shipping,
    total,
    orderDate: now.toISOString(),
    estimatedDelivery: estDelivery.toISOString(),
    carrier,
    shippingAddress: userData.address,
    paymentMethod: userData.paymentDetails
  };

  orders.unshift(order);
  saveOrders();
  cart = [];
  saveCart();
  updateCartBadge();

  showToast(currentLang === 'en' ? `Order placed! Tracking: ${trackingNumber}` : `訂單已成立！追蹤號碼：${trackingNumber}`, 'success');

  setTimeout(() => { window.location.href = `account.html?order=${orderNumber}`; }, 1800);
}

function backToCart() {
  document.getElementById('checkout-section').style.display = 'none';
  document.getElementById('cart-section').style.display = 'block';
}

function saveCart() { localStorage.setItem('cart', JSON.stringify(cart)); }
function loadCart() { const s = localStorage.getItem('cart'); if (s) cart = JSON.parse(s); }
function saveOrders() { localStorage.setItem('orders', JSON.stringify(orders)); }
function loadOrders() { const s = localStorage.getItem('orders'); if (s) orders = JSON.parse(s); }

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toast.setAttribute('data-testid', 'toast-message');
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 100);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3500);
}

// ====== ACCOUNT / ORDER TRACKING ======
function renderAccount() {
  const t = (en, zh) => currentLang === 'en' ? en : zh;
  const userInfoEl = document.getElementById('account-user-info');
  if (userInfoEl) {
    userInfoEl.innerHTML = `
      <div class="account-info-card" data-testid="account-info-card">
        <div class="account-avatar">${userData.name.charAt(0)}</div>
        <div class="account-details">
          <h2 class="account-name" data-testid="account-user-name">${userData.name}</h2>
          <p class="account-email" data-testid="account-user-email">${userData.email}</p>
          <p class="account-phone" data-testid="account-user-phone">${userData.phone}</p>
          <p class="account-address" data-testid="account-user-address">${t(userData.address.en, userData.address.zh)}</p>
        </div>
      </div>
    `;
  }

  const ordersContainer = document.getElementById('orders-list');
  if (!ordersContainer) return;

  if (orders.length === 0) {
    ordersContainer.innerHTML = `
      <div class="empty-orders" data-testid="empty-orders">
        <h3>${t('No orders yet', '尚無訂單')}</h3>
        <p>${t('Your order history will appear here.', '您的訂單記錄將顯示於此。')}</p>
        <a href="shop.html" class="btn-primary" style="margin-top: 1.5rem;">${t('Start Shopping', '開始購物')}</a>
      </div>
    `;
    return;
  }

  // Highlight specific order if URL param
  const params = new URLSearchParams(window.location.search);
  const highlightOrder = params.get('order');

  ordersContainer.innerHTML = orders.map(order => orderCardHTML(order, highlightOrder === order.orderNumber)).join('');
}

function orderCardHTML(order, highlight = false) {
  const t = (en, zh) => currentLang === 'en' ? en : zh;
  const statusLabels = {
    placed: { en: 'Order Placed', zh: '訂單成立' },
    processing: { en: 'Processing', zh: '處理中' },
    shipped: { en: 'Shipped', zh: '已出貨' },
    in_transit: { en: 'In Transit', zh: '運送中' },
    out_for_delivery: { en: 'Out for Delivery', zh: '配送中' },
    delivered: { en: 'Delivered', zh: '已送達' }
  };

  // Simulate progressive status based on order age
  const ageHours = (Date.now() - new Date(order.orderDate).getTime()) / (1000 * 60 * 60);
  let currentStatusKey = 'processing';
  if (ageHours > 72) currentStatusKey = 'delivered';
  else if (ageHours > 48) currentStatusKey = 'out_for_delivery';
  else if (ageHours > 24) currentStatusKey = 'in_transit';
  else if (ageHours > 6) currentStatusKey = 'shipped';

  const statusOrder = ['placed', 'processing', 'shipped', 'in_transit', 'out_for_delivery', 'delivered'];
  const currentStep = statusOrder.indexOf(currentStatusKey);

  const orderDate = new Date(order.orderDate);
  const estDate = new Date(order.estimatedDelivery);
  const dateOpts = { year: 'numeric', month: 'short', day: 'numeric' };

  return `
    <div class="order-card ${highlight ? 'order-highlight' : ''}" data-testid="order-card-${order.orderNumber}">
      <div class="order-header">
        <div>
          <p class="order-label">${t('Order Number', '訂單號碼')}</p>
          <h3 class="order-number" data-testid="order-number-${order.orderNumber}">#${order.orderNumber}</h3>
        </div>
        <div class="order-status-badge status-${currentStatusKey}" data-testid="order-status-${order.orderNumber}">
          ${t(statusLabels[currentStatusKey].en, statusLabels[currentStatusKey].zh)}
        </div>
      </div>

      <div class="tracking-section">
        <div class="tracking-row">
          <span class="tracking-label">${t('Tracking Number', '追蹤號碼')}</span>
          <span class="tracking-value" data-testid="tracking-number-${order.orderNumber}">${order.trackingNumber}</span>
        </div>
        <div class="tracking-row">
          <span class="tracking-label">${t('Carrier', '物流公司')}</span>
          <span class="tracking-value">${t(order.carrier.en, order.carrier.zh)}</span>
        </div>
        <div class="tracking-row">
          <span class="tracking-label">${t('Estimated Delivery', '預計送達')}</span>
          <span class="tracking-value">${estDate.toLocaleDateString(currentLang === 'en' ? 'en-US' : 'zh-TW', dateOpts)}</span>
        </div>
      </div>

      <div class="tracking-progress" data-testid="tracking-progress-${order.orderNumber}">
        ${statusOrder.map((s, i) => `
          <div class="progress-step ${i <= currentStep ? 'completed' : ''} ${i === currentStep ? 'current' : ''}">
            <div class="progress-dot"></div>
            <span class="progress-label">${t(statusLabels[s].en, statusLabels[s].zh)}</span>
          </div>
        `).join('')}
      </div>

      <div class="order-items">
        ${order.items.map(item => `
          <div class="order-item" data-testid="order-item-${order.orderNumber}-${item.id}">
            <img src="${item.imageUrl}" alt="${t(item.nameEn, item.nameZh)}" class="order-item-image" />
            <div class="order-item-info">
              <p class="order-item-name">${t(item.nameEn, item.nameZh)}</p>
              <p class="order-item-qty">${t('Qty', '數量')}: ${item.quantity}</p>
            </div>
            <p class="order-item-price">NT$ ${(item.price * item.quantity).toLocaleString()}</p>
          </div>
        `).join('')}
      </div>

      <div class="order-footer">
        <span class="order-date">${t('Ordered on', '訂購日期')}: ${orderDate.toLocaleDateString(currentLang === 'en' ? 'en-US' : 'zh-TW', dateOpts)}</span>
        <span class="order-total" data-testid="order-total-${order.orderNumber}">${t('Total', '總計')}: NT$ ${order.total.toLocaleString()}</span>
      </div>
    </div>
  `;
}

// ====== CHAT SUPPORT WIDGET ======
function injectChatWidget() {
  if (document.getElementById('chat-widget')) return;
  const widget = document.createElement('div');
  widget.id = 'chat-widget';
  widget.innerHTML = `
    <button id="chat-toggle-btn" onclick="toggleChat()" data-testid="chat-toggle-btn" aria-label="Open chat">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
      <span class="chat-pulse"></span>
    </button>
    <div id="chat-window" class="chat-window-hidden" data-testid="chat-window">
      <div class="chat-header">
        <div>
          <h4 class="chat-title" data-lang-en="Customer Support" data-lang-zh="客戶支援">Customer Support</h4>
          <p class="chat-status" data-lang-en="Online · Replies instantly" data-lang-zh="線上 · 即時回覆">Online · Replies instantly</p>
        </div>
        <button class="chat-close" onclick="toggleChat()" data-testid="chat-close-btn" aria-label="Close chat">&times;</button>
      </div>
      <div id="chat-messages" class="chat-messages" data-testid="chat-messages"></div>
      <div class="chat-quick-replies" id="chat-quick-replies"></div>
      <form class="chat-input-form" onsubmit="sendChatMessage(event)">
        <input id="chat-input" type="text" class="chat-input" placeholder="${currentLang === 'en' ? 'Type your message...' : '輸入訊息...'}" data-testid="chat-input" autocomplete="off" />
        <button type="submit" class="chat-send-btn" data-testid="chat-send-btn" aria-label="Send">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </form>
    </div>
  `;
  document.body.appendChild(widget);
  initChatMessages();
}

let chatOpen = false;
function toggleChat() {
  const win = document.getElementById('chat-window');
  const btn = document.getElementById('chat-toggle-btn');
  chatOpen = !chatOpen;
  win.classList.toggle('chat-window-hidden', !chatOpen);
  btn.classList.toggle('chat-active', chatOpen);
}

function initChatMessages() {
  const t = (en, zh) => currentLang === 'en' ? en : zh;
  const greeting = t(
    `Welcome to RenzScents! I'm here to help with questions about our fragrances, orders, or shipping in Taiwan. How can I assist you today?`,
    `歡迎光臨 RenzScents！我可以協助您解答關於香水、訂單，或臺灣境內運送的問題。今天有什麼可以為您服務的呢？`
  );
  appendChatMessage(greeting, 'bot');
  renderQuickReplies();
}

function renderQuickReplies() {
  const t = (en, zh) => currentLang === 'en' ? en : zh;
  const container = document.getElementById('chat-quick-replies');
  if (!container) return;
  const replies = [
    { key: 'shipping', en: 'Shipping in Taiwan?', zh: '臺灣運送資訊？' },
    { key: 'returns', en: 'Return policy', zh: '退貨政策' },
    { key: 'tracking', en: 'Track my order', zh: '追蹤訂單' },
    { key: 'fragrance', en: 'Help choose a fragrance', zh: '選香建議' }
  ];
  container.innerHTML = replies.map(r => `
    <button class="quick-reply-btn" onclick="handleQuickReply('${r.key}')" data-testid="quick-reply-${r.key}">${t(r.en, r.zh)}</button>
  `).join('');
}

function handleQuickReply(key) {
  const t = (en, zh) => currentLang === 'en' ? en : zh;
  const userMsg = {
    shipping: t('Shipping in Taiwan?', '臺灣運送資訊？'),
    returns: t('Return policy', '退貨政策'),
    tracking: t('Track my order', '追蹤訂單'),
    fragrance: t('Help choose a fragrance', '選香建議')
  }[key];
  appendChatMessage(userMsg, 'user');

  const responses = {
    shipping: t(
      'We ship across Taiwan via T-Cat Express (黑貓宅急便) and Hsinchu Logistics. Standard delivery takes 2-3 business days. Free shipping on orders over NT$ 3,000. 7-ELEVEN pickup is also available!',
      '我們透過黑貓宅急便與新竹物流配送至全臺，標準配送時間為 2-3 個工作天。訂單滿 NT$ 3,000 享免運。也提供 7-ELEVEN 取貨服務！'
    ),
    returns: t(
      'Unopened items can be returned within 7 days of delivery for a full refund. Limited Edition fragrances and opened bottles are non-returnable. Contact us to arrange a pickup.',
      '未開封商品自送達日起 7 天內可退貨並全額退款。限量版及已開封商品恕不接受退貨。請聯繫我們安排取件。'
    ),
    tracking: t(
      'You can view real-time tracking for all your orders in the Account page. Each order includes a tracking number and progressive status updates from our Taipei warehouse to your door.',
      '您可以在「帳戶」頁面查看所有訂單的即時追蹤資訊。每筆訂單都包含追蹤號碼，並顯示從臺北倉庫至您家門的進度更新。'
    ),
    fragrance: t(
      'I would love to help! Try our quick guide: For daytime/office wear, try Minimalist Musk or Citrus Bloom. For evenings, Midnight Rose or Smoked Leather. For something rare and special, our Limited Editions like Golden Iris are unmatched.',
      '我很樂意協助！快速指南：日常/辦公室建議「極簡麝香」或「柑橘綻放」；夜晚場合推薦「午夜玫瑰」或「煙燻皮革」；若想要珍稀獨特，限量版的「黃金鳶尾」絕對無可比擬。'
    )
  };
  setTimeout(() => appendChatMessage(responses[key], 'bot'), 600);
}

function sendChatMessage(e) {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg) return;
  appendChatMessage(msg, 'user');
  input.value = '';

  const t = (en, zh) => currentLang === 'en' ? en : zh;
  const lower = msg.toLowerCase();
  let reply;
  if (/ship|deliver|運|配送/i.test(lower)) {
    reply = t('We ship across Taiwan in 2-3 business days via T-Cat Express. Free shipping over NT$ 3,000!', '我們透過黑貓宅急便在 2-3 個工作天內配送至全臺。訂單滿 NT$ 3,000 享免運！');
  } else if (/return|退|refund/i.test(lower)) {
    reply = t('Unopened items returnable within 7 days. Please contact us for pickup.', '未開封商品 7 天內可退貨，請聯繫我們安排取件。');
  } else if (/track|追蹤|order/i.test(lower)) {
    reply = t('Check your Account page for real-time order tracking.', '請至「帳戶」頁面查看即時訂單追蹤。');
  } else if (/limit|限量|edition/i.test(lower)) {
    reply = t('Our Limited Editions are Midnight Rose, Golden Iris, and Royal Oud — produced in small batches each year.', '我們的限量版為「午夜玫瑰」、「黃金鳶尾」與「皇家沉香」，每年僅小批量生產。');
  } else if (/price|cost|價|多少/i.test(lower)) {
    reply = t('Our fragrances range from NT$ 1,200 to NT$ 5,000. Browse the Shop page for full details!', '我們的香水價格從 NT$ 1,200 至 NT$ 5,000 不等。請至「商品」頁面查看詳情！');
  } else {
    reply = t(
      'Thank you for your message! For specific questions, please email us at support@renzscents.com or call +886-2-2345-6789. A team member will respond within 24 hours.',
      '感謝您的訊息！如有具體問題，請寄信至 support@renzscents.com 或致電 +886-2-2345-6789，我們將於 24 小時內回覆。'
    );
  }
  setTimeout(() => appendChatMessage(reply, 'bot'), 800);
}

function appendChatMessage(text, sender) {
  const container = document.getElementById('chat-messages');
  if (!container) return;
  const msg = document.createElement('div');
  msg.className = `chat-message chat-message-${sender}`;
  msg.setAttribute('data-testid', `chat-msg-${sender}`);
  msg.textContent = text;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
}

window.addEventListener('DOMContentLoaded', initWebsite);
