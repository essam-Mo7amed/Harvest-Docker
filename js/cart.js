(() => {
  const CART_KEY = 'harvestCart';
  const WISHLIST_KEY = 'harvestWishlist';
  const read = (key) => {
    try { return JSON.parse(localStorage.getItem(key) || '[]'); }
    catch { return []; }
  };
  let cart = read(CART_KEY).map((item, index) => ({
    id: item.id || item.name || `legacy-${index}`,
    title: item.title || item.name || 'Previously added course',
    price: Number(item.price) || 0
  }));
  let wishlist = read(WISHLIST_KEY);
  if (!wishlist.length) wishlist = read('harvestBookmarks');

  const persist = () => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  };
  const updateCount = () => {
    document.querySelectorAll('[data-cart-count]').forEach((count) => { count.textContent = String(cart.length); });
  };
  const add = (course) => {
    if (cart.some((item) => item.id === course.id)) return false;
    cart.push({ id: course.id, title: course.title, price: Number(course.price) });
    persist(); updateCount(); render(); return true;
  };
  const remove = (id) => { cart = cart.filter((item) => item.id !== id); persist(); updateCount(); render(); };
  const toggleWishlist = (id) => {
    const saved = wishlist.includes(id);
    wishlist = saved ? wishlist.filter((item) => item !== id) : [...wishlist, id];
    persist();
    document.querySelectorAll(`[data-wishlist="${CSS.escape(id)}"]`).forEach((button) => {
      button.classList.toggle('is-saved', !saved);
      button.setAttribute('aria-pressed', String(!saved));
      const currentLabel = button.getAttribute('aria-label');
      if (currentLabel) {
        const title = currentLabel.split(': ').slice(1).join(': ') || 'course';
        button.setAttribute('aria-label', `${!saved ? 'Remove from' : 'Add to'} wishlist: ${title}`);
      } else {
        button.setAttribute('aria-label', !saved ? 'Remove from wishlist' : 'Save to wishlist');
      }
      const icon = button.querySelector('i');
      if (icon) { icon.classList.toggle('fa-solid', !saved); icon.classList.toggle('fa-regular', saved); }
    });
    return !saved;
  };
  const isSaved = (id) => wishlist.includes(id);
  const migrateLegacyData = (courses) => {
    const findCourse = (idOrTitle) => courses.find((course) => course.id === idOrTitle || course.title === idOrTitle);
    cart = cart.map((item) => {
      const course = findCourse(item.id) || findCourse(item.title);
      return course ? { id: course.id, title: course.title, price: course.price } : item;
    });
    wishlist = wishlist.map((idOrTitle) => findCourse(idOrTitle)?.id || idOrTitle);
    persist(); updateCount(); render();
  };
  const render = () => {
    const items = document.querySelector('[data-cart-items]');
    const total = document.querySelector('[data-cart-total]');
    if (!items || !total) return;
    if (!cart.length) {
      items.innerHTML = '<div class="cart-empty"><i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>Your cart is ready for its first course.</div>';
    } else {
      items.innerHTML = cart.map((item) => `<article class="cart-item"><div><h3>${escapeHTML(item.title)}</h3><p>$${Number(item.price).toFixed(2)}</p></div><button class="cart-remove" type="button" data-cart-remove="${escapeHTML(item.id)}" aria-label="Remove ${escapeHTML(item.title)} from cart">Remove</button></article>`).join('');
    }
    total.textContent = cart.reduce((sum, item) => sum + Number(item.price), 0).toFixed(2);
  };
  const escapeHTML = (text) => String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const open = () => { const panel = document.querySelector('[data-cart-backdrop]'); if (!panel) return; panel.classList.add('is-open'); panel.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; document.querySelector('[data-cart-close]')?.focus(); };
  const close = () => { const panel = document.querySelector('[data-cart-backdrop]'); if (!panel) return; panel.classList.remove('is-open'); panel.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };

  document.addEventListener('DOMContentLoaded', () => {
    const drawer = document.createElement('div');
    drawer.className = 'cart-backdrop'; drawer.dataset.cartBackdrop = ''; drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML = `<aside class="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cartHeading"><div class="cart-panel-head"><h2 id="cartHeading">Your learning cart</h2><button class="icon-button" type="button" data-cart-close aria-label="Close cart"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div><div class="cart-items" data-cart-items></div><div class="cart-panel-foot"><div class="cart-total-row"><span>Total</span><span>$<span data-cart-total>0.00</span></span></div><button class="btn btn-primary btn-block" type="button" data-checkout>Continue to checkout</button><p class="field-hint">Secure checkout will be available when Harvest is connected to a payment provider.</p></div></aside>`;
    document.body.append(drawer); updateCount(); render();
  });
  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-cart-open]')) open();
    if (event.target.closest('[data-cart-close]') || event.target.matches('[data-cart-backdrop]')) close();
    const removeButton = event.target.closest('[data-cart-remove]'); if (removeButton) { remove(removeButton.dataset.cartRemove); window.Harvest?.toast('Course removed from your cart.'); }
    if (event.target.closest('[data-checkout]')) window.Harvest?.toast(cart.length ? 'Demo checkout: connect a payment backend to accept payments.' : 'Your cart is empty.');
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
  window.HarvestCart = { add, remove, toggleWishlist, isSaved, migrateLegacyData, getItems: () => [...cart], open, close };
})();
