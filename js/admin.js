(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nf = new Intl.NumberFormat('ru-RU');
  const money = v => nf.format(v) + ' сом';

  const api = async (url, opts) => {
    let res;
    try { res = await fetch(url, opts); }
    catch (e) { const err = new Error('Нет связи с сервером. Запустите backend (python app.py) и обновите страницу.'); err.status = 0; throw err; }
    let data = null;
    try { data = await res.json(); } catch (e) { /* not JSON */ }
    if (!res.ok) { const err = new Error((data && data.error) || `Ошибка ${res.status}`); err.status = res.status; throw err; }
    return data;
  };
  const send = (url, method, body) => api(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });

  const toastEl = $('#toast'), toastMsg = $('#toastMsg');
  let toastTimer;
  const toast = msg => {
    toastMsg.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 3600);
  };

  const gate = $('#admGate'), appEl = $('#admApp'), userBox = $('#admUser');

  async function load() {
    let user = null;
    try { user = (await api('/api/me')).user; } catch (e) { user = null; }
    if (!user || user.role !== 'admin') {
      gate.hidden = false;
      gate.innerHTML = `<div class="adm-gate-card">
        <span class="empty-mark" aria-hidden="true">Λ</span>
        <h1>${user ? 'Нет доступа' : 'Нужен вход администратора'}</h1>
        <p>${user ? 'У этого аккаунта нет прав администратора.' : 'Войдите на главной странице под аккаунтом администратора и откройте /admin снова.'}</p>
        <a class="btn btn-dark" href="/">На главную</a>
      </div>`;
      return;
    }
    userBox.innerHTML = `<span>${esc(user.email)}</span>
      <a class="btn btn-outline btn-add" href="/">В магазин</a>
      <button class="btn btn-dark btn-add" id="admOut" type="button">Выйти</button>`;
    $('#admOut').addEventListener('click', async () => {
      try { await send('/api/logout', 'POST'); } catch (e) { /* ignore */ }
      location.href = '/';
    });
    appEl.hidden = false;
    try {
      await Promise.all([loadProducts(), loadOrders(), loadUsers()]);
    } catch (ex) {
      if (ex.status === 401) return load();
      toast(ex.message);
    }
  }

  async function loadProducts() {
    const data = await api('/api/products');
    $('#admProducts').innerHTML = `<thead><tr><th>ID</th><th>Название</th><th>Цена, сом</th><th>Остаток, шт.</th><th></th></tr></thead><tbody>` +
      data.products.map(p => `<tr data-pid="${p.id}">
        <td>${p.id}</td>
        <td>${esc(p.name)}</td>
        <td><input class="co-input adm-num" type="number" min="0" step="1" data-price value="${p.price}" aria-label="Цена: ${esc(p.name)}"></td>
        <td><input class="co-input adm-num" type="number" min="0" step="1" data-stock value="${p.stock}" aria-label="Остаток: ${esc(p.name)}"></td>
        <td><button class="btn btn-dark btn-add" type="button" data-save>Сохранить</button></td>
      </tr>`).join('') + '</tbody>';
  }

  $('#admProducts').addEventListener('click', async e => {
    const btn = e.target.closest('[data-save]');
    if (!btn) return;
    const tr = btn.closest('tr');
    const price = Number($('[data-price]', tr).value), stock = Number($('[data-stock]', tr).value);
    if (!Number.isInteger(price) || price < 0 || !Number.isInteger(stock) || stock < 0) {
      toast('Цена и остаток должны быть целыми числами от 0.');
      return;
    }
    btn.disabled = true;
    try {
      const p = await send('/api/admin/products/' + tr.dataset.pid, 'PUT', { price, stock });
      toast(`Сохранено: ${p.name} · ${money(p.price)} · ${p.stock} шт.`);
    } catch (ex) {
      if (ex.status === 401 || ex.status === 403) { toast('Нужен вход администратора. Обновите страницу.'); load(); return; }
      toast(ex.message);
    } finally {
      btn.disabled = false;
    }
  });

  async function loadOrders() {
    const data = await api('/api/orders');
    const rows = data.orders;
    $('#admOrdersSub').textContent = rows.length
      ? `Всего заказов: ${rows.length}. Сумма: ${money(rows.reduce((s, o) => s + o.product_price * o.quantity, 0))}.`
      : 'Заказов пока нет.';
    $('#admOrders').innerHTML = rows.length
      ? `<thead><tr><th>№</th><th>Дата</th><th>Покупатель</th><th>Товар</th><th>Кол-во</th><th>Сумма</th></tr></thead><tbody>` +
        rows.map(o => `<tr>
          <td>${o.id}</td><td>${esc(o.ordered_at)}</td><td>${esc(o.user_name)}</td>
          <td>${esc(o.product_name)}</td><td>${o.quantity}</td><td>${money(o.product_price * o.quantity)}</td>
        </tr>`).join('') + '</tbody>'
      : '<tbody><tr><td class="adm-empty">Заказов пока нет.</td></tr></tbody>';
  }

  async function loadUsers() {
    const data = await api('/api/admin/users');
    const rows = data.users;
    $('#admUsersSub').textContent = `Всего пользователей: ${rows.length}.`;
    $('#admUsers').innerHTML = `<thead><tr><th>ID</th><th>Имя</th><th>E-mail</th><th>Телефон</th><th>Роль</th></tr></thead><tbody>` +
      rows.map(u => `<tr>
        <td>${u.id}</td><td>${esc(u.full_name)}</td><td>${esc(u.email)}</td>
        <td>${u.phone ? esc(u.phone) : '—'}</td><td>${u.role === 'admin' ? 'администратор' : 'покупатель'}</td>
      </tr>`).join('') + '</tbody>';
  }

  load();
})();
