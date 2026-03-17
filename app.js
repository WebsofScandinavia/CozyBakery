// Data
const products = [
  { id: 1, name: 'Chocolate Fudge Cake', category: 'cakes', desc: 'Rich, moist chocolate cake with fudgy frosting.', sizes: ['6"', '8"', '10"'], price: '$45.00', img: 'fudge.jpg' },
  { id: 2, name: 'Strawberry Shortcake', category: 'cakes', desc: 'Vanilla sponge layered with fresh strawberries and whipped cream.', sizes: ['6"', '8"', '10"'], price: '$40.00', img: 'strawberry.jpg' },
  { id: 3, name: 'Lemon Cheesecake', category: 'cakes', desc: 'Zesty lemon cheesecake with a graham cracker crust.', sizes: ['8"'], price: '$50.00', img: 'lemon.jpg' },
  { id: 4, name: 'Vanilla Celebration Cake', category: 'cakes', desc: 'Classic vanilla cake with colorful sprinkles and buttercream.', sizes: ['6"', '8"'], price: '$40.00', img: 'vanilla.jpg' },
  { id: 5, name: 'Chocolate Cupcakes', category: 'cupcakes', desc: 'Decadent chocolate cupcakes topped with rich dark chocolate ganache swirl.', sizes: ['6 pack', '12 pack'], price: '$18.00', img: 'Chocolate-Raspberry-Cupcakes-square.jpg' },
  { id: 6, name: 'Vanilla Cupcakes', category: 'cupcakes', desc: 'Light fluffy vanilla cupcakes with pastel buttercream.', sizes: ['6 pack', '12 pack'], price: '$18.00', img: 'vanilla-cupcakes.jpg' },
  { id: 7, name: 'Red Velvet Cupcakes', category: 'cupcakes', desc: 'Classic red velvet topped with cream cheese frosting.', sizes: ['6 pack', '12 pack'], price: '$20.00', img: 'muffins.jpg' },
  { id: 8, name: 'Macrons', category: 'treats', desc: 'Delicate and colorful French macrons in assorted flavors.', sizes: ['Box of 6'], price: '$15.00', img: 'macron-sweet.jpg' },
  { id: 9, name: 'Assorted Donuts', category: 'treats', desc: 'Freshly baked donuts with various glazes and toppings.', sizes: ['Box of 12'], price: '$12.00', img: 'donuts-sweet.jpg' },
  { id: 10, name: 'Candy Box', category: 'treats', desc: 'A sweet assortment of handmade candies.', sizes: ['1 Box'], price: '$35.00', img: 'candy-sweet.jpg' },
];

// App Initialization
let cart = [];

document.addEventListener('DOMContentLoaded', () => {
  initRouting();
  renderProducts();
  setupForm();
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile Menu Toggle
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });

  // Close mobile menu on click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
    });
  });

  // Menu Filtering
  const filterBtns = document.querySelectorAll('.menu-filter');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      renderProducts(e.target.dataset.filter);
    });
  });
});

// Routing
function initRouting() {
  const sections = document.querySelectorAll('.page-section');
  const navLinks = document.querySelectorAll('.nav-link');

  function navigate() {
    let hash = window.location.hash || '#home';

    // Update active section
    sections.forEach(sec => {
      sec.classList.remove('active');
    });

    const activeSection = document.querySelector(hash);
    if (activeSection) {
      activeSection.classList.add('active');
      window.scrollTo(0, 0);
    }

    // Update active nav link
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === hash) {
        link.classList.add('active');
      }
    });

    if (hash === '#cart') {
      updateCartDisplay();
    }
  }

  window.addEventListener('hashchange', navigate);
  navigate(); // Call on load
}

// Rendering
function renderProducts(filter = 'all') {
  const menuGrid = document.getElementById('menu-grid');
  const featuredGrid = document.getElementById('featured-grid');

  // Featured (just first 4 cakes)
  if (featuredGrid && featuredGrid.children.length === 0) {
    const featured = products.slice(0, 4);
    featuredGrid.innerHTML = featured.map(createCardHTML).join('');
  }

  // Full Menu
  if (menuGrid) {
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    menuGrid.innerHTML = filtered.map(createCardHTML).join('');
  }
}

function createCardHTML(product) {
  const sizeOptions = product.sizes.map(s => `<option value="${s}">${s}</option>`).join('');
  const selectHtml = product.sizes.length > 1 ? `<select id="size-${product.id}" style="margin-bottom: 0.5rem; padding: 0.3rem;">${sizeOptions}</select>` : `<input type="hidden" id="size-${product.id}" value="${product.sizes[0]}"><p style="font-size: 0.8rem; margin-bottom: 0.5rem;">Size: ${product.sizes[0]}</p>`;

  return `
    <div class="card">
      <img src="${product.img}" alt="${product.name}" class="card-img" onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\\\'http://www.w3.org/2000/svg\\\' width=\\\'100%\\\' height=\\\'100%\\\'><rect width=\\\'100%\\\' height=\\\'100%\\\' fill=\\\'#FFD6E0\\\'/><text x=\\\'50%\\\' y=\\\'50%\\\' font-family=\\\'sans-serif\\\' font-weight=\\\'bold\\\' font-size=\\\'20\\\' fill=\\\'#5A3E36\\\' text-anchor=\\\'middle\\\' dy=\\\'.3em\\\'>${encodeURIComponent(product.name)}</text></svg>';">
      <div class="card-content">
        <h3 class="card-title">${product.name}</h3>
        <p class="card-desc">${product.desc}</p>
        ${selectHtml}
        <div class="card-footer">
          <span class="card-price">${product.price}</span>
          <button class="btn btn-secondary" style="padding: 0.5rem 1rem;" onclick="addToCart(${product.id}, '${product.name}', '${product.price}')">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
}

// Cart System
function updateCartCount() {
  const cartLink = document.getElementById('nav-cart');
  if (cartLink) {
    cartLink.textContent = `🛒 Cart (${cart.length})`;
  }
}

function addToCart(id, name, price) {
  const sizeEl = document.getElementById(`size-${id}`);
  const size = sizeEl ? sizeEl.value : '';

  cart.push({ id: Date.now(), name, price, size, type: 'standard' });
  updateCartCount();
  alert(`${name} (${size}) added to your cart!`);
}

function removeCartItem(uniqueId) {
  cart = cart.filter(item => item.id !== uniqueId);
  updateCartCount();
  updateCartDisplay();
}

// Custom Cake Builder
function proceedToCartWithCustomCake() {
  const form = document.getElementById('customCakeForm');
  const flavor = form.cakeFlavor.value;
  const filling = form.cakeFilling.value;
  const frosting = form.cakeFrosting.value;

  if (!flavor || !filling || !frosting) {
    alert("Please select flavor, filling, and frosting to continue.");
    return;
  }

  const decs = Array.from(form.decorations)
    .filter(cb => cb.checked)
    .map(cb => cb.value)
    .join(', ');

  const msg = form.specialMessage.value;

  const desc = `Flavor: ${flavor} | Filling: ${filling} | Frosting: ${frosting} | Decorations: ${decs || 'None'} | Message: ${msg || 'None'}`;

  cart.push({ id: Date.now(), name: 'Custom Cake Order', price: 'TBD', size: 'Custom', type: 'custom', desc: desc });
  updateCartCount();
  alert("Custom cake added to your cart!");
  window.location.hash = '#cart';
}

function presetOrder(item) {
  window.location.hash = '#cart';
}

function updateCartDisplay() {
  const summaryEl = document.getElementById('cart-summary');
  if (!summaryEl) return;

  if (cart.length === 0) {
    summaryEl.innerHTML = '<p>Your cart is empty.</p>';
    return;
  }

  let html = '<h4 style="margin-bottom: 1rem; color: var(--color-brown);">Cart Summary</h4><ul style="list-style: none; margin-bottom: 1rem;">';

  cart.forEach(item => {
    html += `
      <li style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; padding: 0.5rem; background: #fff; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
        <div>
          <strong>${item.name}</strong> (${item.size})
          ${item.type === 'custom' ? `<br><span style="font-size: 0.85rem; color: #666;">${item.desc}</span>` : ''}
        </div>
        <div style="text-align: right;">
          <span style="font-weight: 600; color: var(--color-brown);">${item.price}</span><br>
          <button type="button" onclick="removeCartItem(${item.id})" style="background: none; border: none; color: #d9534f; cursor: pointer; font-size: 0.8rem; text-decoration: underline;">Remove</button>
        </div>
      </li>
    `;
  });

  html += '</ul>';
  summaryEl.innerHTML = html;
}

// Form Submission via Web3Forms (Aesthetic, No Redirect)
function setupForm() {
  const form = document.getElementById('orderForm');
  const statusDiv = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty! Please add some items before submitting an order request.");
      return;
    }

    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    statusDiv.textContent = '';
    statusDiv.style.color = 'inherit';

    // Build the order message logically
    let orderString = "🛒 NEW ORDER REQUEST\n\n";
    cart.forEach((item, index) => {
      orderString += `${index + 1}. ${item.name} (${item.size}) - ${item.price}\n`;
      if (item.type === 'custom') {
        orderString += `   Details: ${item.desc}\n`;
      }
    });

    const notes = document.getElementById('orderNotes').value;
    if (notes) {
      orderString += `\n📝 Notes/Requests:\n${notes}\n`;
    }

    // API Key from prompt
    const apiKey = '990b6657-e9c5-43ab-a265-6928903c86ea';

    const formData = new FormData(form);

    // Add additional fields for Web3Forms
    formData.append('access_key', apiKey);
    formData.append('subject', 'New Bakery Order / Contact! 🍰');
    formData.append('from_name', 'Cozy Bakery Website');

    // Append the compiled cart
    formData.append('message', orderString);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        statusDiv.style.color = '#5A3E36';
        statusDiv.textContent = '🎉 Your order request has been sent! We will contact you soon.';
        form.reset();
        cart = []; // Empty the cart on success
        updateCartCount();
        updateCartDisplay();
      } else {
        statusDiv.style.color = '#d9534f';
        statusDiv.textContent = 'Oh no! Something went wrong! Please try again or email us directly.';
      }
    } catch (err) {
      statusDiv.style.color = '#d9534f';
      statusDiv.textContent = 'Network error. Please try again.';
      console.error(err);
    } finally {
      submitBtn.textContent = 'Submit Order';
      submitBtn.disabled = false;
    }
  });
}
