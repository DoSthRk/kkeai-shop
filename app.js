import { CATEGORIES, SCENARIOS, PRODUCTS, DELIVERY_LABELS } from './data/products.js';

// 品牌与客服配置（后续添加微信/TG 直接改这里即可）
const STORE_CONFIG = {
  brandName: 'kkeai',
  shopOrigin: 'https://shop.dosthrk.com',
  storageKey: 'kkeai_shop_cart_v1',
  supportChannels: [
    { label: '客服邮箱', value: 'dosthrk@outlook.com', hint: '售前咨询、批量采购与售后核对', copyable: true },
    { label: '在线商城与订单', value: 'https://shop.dosthrk.com', hint: '结算、查单与更多规格', href: 'https://shop.dosthrk.com' },
    { label: '历史订单找回', value: 'https://shop.dosthrk.com/guest/orders', hint: '凭下单邮箱与查询密码随时查看', href: 'https://shop.dosthrk.com/guest/orders' },
    { label: '客服在线时间', value: '09:30 – 23:30（GMT+8）', hint: '自动发货商品 24 小时不受影响', copyable: false }
  ]
};

function loadCart() {
  try {
    const raw = localStorage.getItem(STORE_CONFIG.storageKey);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

const cart = loadCart();

const ui = {
  cat: 'all',
  scenario: 'all',
  search: '',
  sort: 'featured',
  delivery: 'all'
};

function saveCart() {
  try {
    localStorage.setItem(STORE_CONFIG.storageKey, JSON.stringify(cart));
  } catch {
    // ignore quota errors
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function money(val) {
  return `¥${Number(val).toFixed(2)}`;
}

function checkoutUrl(productId) {
  return `${STORE_CONFIG.shopOrigin}/buy/${productId}`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    el.hidden = true;
  }, 2400);
}

async function copyText(text, okMsg = '已复制到剪贴板') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(okMsg);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(okMsg);
  }
}

function getFilteredProducts() {
  const q = ui.search.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    if (ui.cat !== 'all' && p.cat !== ui.cat) return false;
    if (ui.scenario !== 'all' && !p.scenarios.includes(ui.scenario)) return false;
    if (ui.delivery !== 'all' && p.delivery !== ui.delivery) return false;
    if (q) {
      const hay = `${p.id} ${p.name} ${p.desc} ${p.categoryLabel}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (ui.sort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (ui.sort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (ui.sort === 'skus-desc') {
    list.sort((a, b) => b.skus - a.skus);
  } else {
    list.sort((a, b) => (a.featured - b.featured) || (a.sort - b.sort));
  }
  return list;
}

function renderScenarioPills() {
  document.getElementById('scenario-pills').innerHTML = SCENARIOS.map((s) => `
    <button type="button" class="scenario-chip ${ui.scenario === s.id ? 'is-active' : ''}" data-scenario="${escapeHtml(s.id)}">
      ${escapeHtml(s.label)}
    </button>
  `).join('');
}

function renderCategoryTabs() {
  document.getElementById('category-tabs').innerHTML = CATEGORIES.map((c) => {
    const count = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === c.id).length;
    return `
      <button type="button" role="tab" aria-selected="${ui.cat === c.id}" class="cat-tab ${ui.cat === c.id ? 'is-active' : ''}" data-cat="${escapeHtml(c.id)}">
        <span>${escapeHtml(c.short)}</span>
        <span class="tab-num">${count}</span>
      </button>
    `;
  }).join('');
}

function renderStorefront() {
  renderScenarioPills();
  renderCategoryTabs();

  const list = getFilteredProducts();
  const grid = document.getElementById('product-grid');
  const empty = document.getElementById('store-empty');
  document.getElementById('catalog-count').textContent = `共 ${list.length} 款精选商品`;

  if (list.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  grid.innerHTML = list.map((p) => {
    const del = DELIVERY_LABELS[p.delivery];
    return `
      <article class="product-card" data-product-id="${p.id}">
        <div class="pc-top">
          <span class="pc-cat">${escapeHtml(p.categoryShort)}</span>
          <span class="badge ${del.cls}">${del.label}</span>
        </div>
        <h3 class="pc-title" data-open-product="${p.id}" tabindex="0">${escapeHtml(p.name)}</h3>
        <p class="pc-desc">${escapeHtml(p.desc)}</p>
        <div class="pc-meta">
          <span>${p.skus} 档规格可选</span>
          <span>编号 #${p.id}</span>
        </div>
        <div class="pc-foot">
          <div class="pc-price-block">
            <strong class="pc-price">${money(p.price)}</strong>
            <span class="pc-price-sub">${p.skus > 1 ? '起始售价' : '参考售价'}</span>
          </div>
          <div class="pc-actions">
            <button type="button" class="btn btn-secondary btn-xs" data-add-cart="${p.id}">加清单</button>
            <button type="button" class="btn btn-primary btn-xs" data-open-product="${p.id}">详情</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function closeAllOverlays() {
  document.getElementById('drawer-overlay').hidden = true;
  document.getElementById('product-drawer').hidden = true;
  document.getElementById('cart-drawer').hidden = true;
  document.getElementById('support-modal').hidden = true;
}

function openProductDrawer(productId) {
  const p = PRODUCTS.find((x) => x.id === Number(productId));
  if (!p) return;
  const del = DELIVERY_LABELS[p.delivery];

  document.getElementById('pd-category').textContent = `${p.categoryLabel} · 编号 #${p.id}`;
  document.getElementById('pd-title').textContent = p.name;
  document.getElementById('pd-price').textContent = money(p.price);

  const buyBtn = document.getElementById('pd-buy-now');
  buyBtn.href = checkoutUrl(p.id);
  document.getElementById('pd-add-cart').dataset.productId = String(p.id);

  document.getElementById('pd-body').innerHTML = `
    <div class="pd-kv">
      <div><span>交付方式</span><strong>${escapeHtml(del.label)}</strong></div>
      <div><span>可选规格</span><strong>${p.skus} 档 SKU</strong></div>
      <div><span>结算页面</span><strong>shop.dosthrk.com</strong></div>
      <div><span>支持方式</span><strong>游客免登录直购</strong></div>
    </div>
    <div class="pd-section">
      <h4>商品简介</h4>
      <p style="margin:0;color:var(--ink-secondary);font-size:13px;">${escapeHtml(p.desc)}</p>
    </div>
    ${p.note ? `<div class="pd-section"><div class="pd-note-box">${escapeHtml(p.note)}</div></div>` : ''}
    <div class="pd-section">
      <h4>购买与售后说明</h4>
      <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--ink-muted);">
        <li>点击“前往结算”后在独立结算页选择具体规格并付款。</li>
        <li>自动发货类商品付款后立即显示卡密与教程；人工订单在线期间通常 3 分钟内响应。</li>
        <li>订单记录可在顶部“订单查询”凭邮箱找回。</li>
      </ul>
    </div>
  `;

  document.getElementById('drawer-overlay').hidden = false;
  document.getElementById('product-drawer').hidden = false;
}

function updateCartBadge() {
  const totalQty = Object.values(cart).reduce((sum, q) => sum + Number(q || 0), 0);
  document.getElementById('cart-count').textContent = String(totalQty);
}

function addToCart(productId) {
  const key = String(productId);
  cart[key] = (cart[key] || 0) + 1;
  saveCart();
  updateCartBadge();
  const p = PRODUCTS.find((x) => x.id === Number(productId));
  showToast(`已加入清单：${p ? p.name.slice(0, 18) : `#${productId}`}`);
}

function renderCartDrawer() {
  const body = document.getElementById('cart-body');
  const totalEl = document.getElementById('cart-total');
  const entries = Object.entries(cart)
    .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === Number(id)), qty: Number(qty) }))
    .filter((e) => e.product && e.qty > 0);

  if (entries.length === 0) {
    body.innerHTML = `<div style="padding:36px 0;text-align:center;color:var(--ink-muted);">清单还是空的，挑几件常用工具加入吧。</div>`;
    totalEl.textContent = money(0);
    return;
  }

  let total = 0;
  body.innerHTML = entries.map(({ product, qty }) => {
    const sub = product.price * qty;
    total += sub;
    return `
      <div class="cart-item">
        <div style="min-width:0;flex:1;">
          <strong>${escapeHtml(product.name)}</strong>
          <div class="cart-item-meta">
            <span class="num">${money(product.price)} / 件</span>
            <a class="inline-action" href="${escapeHtml(checkoutUrl(product.id))}" target="_blank" rel="noopener">单项结算</a>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
          <div class="qty-box">
            <button type="button" data-cart-dec="${product.id}" aria-label="减少数量">-</button>
            <span>${qty}</span>
            <button type="button" data-cart-inc="${product.id}" aria-label="增加数量">+</button>
          </div>
          <strong class="num" style="font-size:13px;">${money(sub)}</strong>
        </div>
      </div>
    `;
  }).join('');

  totalEl.textContent = money(total);
}

function openCartDrawer() {
  renderCartDrawer();
  document.getElementById('drawer-overlay').hidden = false;
  document.getElementById('cart-drawer').hidden = false;
}

function openSupportModal() {
  document.getElementById('support-channels').innerHTML = STORE_CONFIG.supportChannels.map((ch) => `
    <div class="support-card">
      <span>${escapeHtml(ch.label)}</span>
      <strong>${escapeHtml(ch.value)}</strong>
      <div style="font-size:11px;color:var(--ink-muted);margin-bottom:6px;">${escapeHtml(ch.hint)}</div>
      ${ch.href
        ? `<a class="btn btn-secondary btn-xs" href="${escapeHtml(ch.href)}" target="_blank" rel="noopener">前往打开</a>`
        : ch.copyable
          ? `<button type="button" class="btn btn-secondary btn-xs" data-copy-raw="${escapeHtml(ch.value)}">复制</button>`
          : ''}
    </div>
  `).join('');
  document.getElementById('drawer-overlay').hidden = false;
  document.getElementById('support-modal').hidden = false;
}

function bindEvents() {
  document.addEventListener('click', (e) => {
    const scenarioBtn = e.target.closest('[data-scenario]');
    if (scenarioBtn) {
      ui.scenario = scenarioBtn.dataset.scenario;
      renderStorefront();
      return;
    }
    const catBtn = e.target.closest('[data-cat]');
    if (catBtn) {
      ui.cat = catBtn.dataset.cat;
      renderStorefront();
      return;
    }
    const openProd = e.target.closest('[data-open-product]');
    if (openProd) {
      openProductDrawer(openProd.dataset.openProduct);
      return;
    }
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.dataset.addCart);
      return;
    }
    const incBtn = e.target.closest('[data-cart-inc]');
    if (incBtn) {
      addToCart(incBtn.dataset.cartInc);
      renderCartDrawer();
      return;
    }
    const decBtn = e.target.closest('[data-cart-dec]');
    if (decBtn) {
      const k = String(decBtn.dataset.cartDec);
      const next = (cart[k] || 0) - 1;
      if (next <= 0) delete cart[k];
      else cart[k] = next;
      saveCart();
      updateCartBadge();
      renderCartDrawer();
      return;
    }
    const copyRawBtn = e.target.closest('[data-copy-raw]');
    if (copyRawBtn) {
      copyText(copyRawBtn.dataset.copyRaw);
      return;
    }
    if (e.target.closest('[data-close-drawer]')) {
      closeAllOverlays();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
    if (e.key === 'Enter' && e.target.matches('[data-open-product]')) {
      openProductDrawer(e.target.dataset.openProduct);
    }
  });

  document.getElementById('drawer-overlay').addEventListener('click', closeAllOverlays);
  document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
  document.getElementById('open-support-btn').addEventListener('click', openSupportModal);
  document.getElementById('footer-support-btn').addEventListener('click', openSupportModal);

  document.getElementById('pd-add-cart').addEventListener('click', (e) => {
    if (e.currentTarget.dataset.productId) {
      addToCart(e.currentTarget.dataset.productId);
    }
  });

  document.getElementById('clear-cart-btn').addEventListener('click', () => {
    for (const k of Object.keys(cart)) delete cart[k];
    saveCart();
    updateCartBadge();
    renderCartDrawer();
    showToast('已清空清单');
  });

  document.getElementById('copy-cart-btn').addEventListener('click', () => {
    const lines = Object.entries(cart)
      .map(([id, qty]) => {
        const p = PRODUCTS.find((x) => x.id === Number(id));
        if (!p || qty <= 0) return null;
        return `- ${p.name} (#${p.id}) × ${qty} = ${money(p.price * qty)}`;
      })
      .filter(Boolean);
    if (!lines.length) return showToast('清单为空，无需复制');
    copyText(`【kkeai 选购清单】\n${lines.join('\n')}`, '已复制选购清单，可发给客服确认');
  });

  const searchInput = document.getElementById('store-search');
  const clearBtn = document.getElementById('store-search-clear');
  searchInput.addEventListener('input', () => {
    ui.search = searchInput.value;
    clearBtn.hidden = !ui.search;
    renderStorefront();
  });
  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    ui.search = '';
    clearBtn.hidden = true;
    renderStorefront();
  });

  document.getElementById('store-sort').addEventListener('change', (e) => {
    ui.sort = e.target.value;
    renderStorefront();
  });

  document.getElementById('store-delivery').addEventListener('change', (e) => {
    ui.delivery = e.target.value;
    renderStorefront();
  });

  document.getElementById('reset-store-filters').addEventListener('click', () => {
    ui.cat = 'all';
    ui.scenario = 'all';
    ui.search = '';
    ui.delivery = 'all';
    ui.sort = 'featured';
    searchInput.value = '';
    clearBtn.hidden = true;
    document.getElementById('store-delivery').value = 'all';
    document.getElementById('store-sort').value = 'featured';
    renderStorefront();
  });
}

updateCartBadge();
bindEvents();
renderStorefront();
