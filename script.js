let products = [
  // Laptops
  { id: 1, name: "Dell XPS 13", price: 999.99, category: "Laptops", image: "images/laptop1.png" },
  { id: 2, name: "MacBook Air", price: 1099.99, category: "Laptops", image: "images/laptop2.png" },
  { id: 3, name: "HP Spectre x360", price: 1199.99, category: "Laptops", image: "images/laptop3.png" },
  { id: 4, name: "Lenovo ThinkPad X1", price: 1299.99, category: "Laptops", image: "images/laptop4.png" },
  { id: 5, name: "Asus ZenBook Pro", price: 1399.99, category: "Laptops", image: "images/laptop5.png" },

  // Phones
  { id: 6, name: "iPhone 14", price: 799.99, category: "Phones", image: "images/phone1.png" },
  { id: 7, name: "Samsung Galaxy S23", price: 749.99, category: "Phones", image: "images/phone2.png" },
  { id: 8, name: "Google Pixel 7", price: 699.99, category: "Phones", image: "images/phone3.png" },
  { id: 9, name: "OnePlus 11", price: 729.99, category: "Phones", image: "images/phone4.png" },
  { id: 10, name: "Motorola Edge+", price: 699.99, category: "Phones", image: "images/phone5.png" },

  // Accessories
  { id: 11, name: "Wireless Mouse", price: 29.99, category: "Accessories", image: "images/accessory1.png" },
  { id: 12, name: "USB-C Hub", price: 49.99, category: "Accessories", image: "images/accessory2.png" },
  { id: 13, name: "Laptop Sleeve", price: 19.99, category: "Accessories", image: "images/accessory3.png" },
  { id: 14, name: "Phone Case", price: 14.99, category: "Accessories", image: "images/accessory4.png" },
  { id: 15, name: "Anker Power Bank", price: 59.99, category: "Accessories", image: "images/accessory5.png" },

  // Software
  { id: 16, name: "Microsoft Office 365", price: 99.99, category: "Software", image: "images/software1.png" },
  { id: 17, name: "Adobe Photoshop", price: 239.99, category: "Software", image: "images/software2.png" },
  { id: 18, name: "Antivirus Pro", price: 49.99, category: "Software", image: "images/software3.png" },
  { id: 19, name: "Final Cut Pro", price: 299.99, category: "Software", image: "images/software4.png" },
  { id: 20, name: "Ableton Live", price: 449.99, category: "Software", image: "images/software5.png" },

  // Tablets
  { id: 21, name: "iPad Pro", price: 999.99, category: "Tablets", image: "images/tablet1.png" },
  { id: 22, name: "Samsung Galaxy Tab S8", price: 849.99, category: "Tablets", image: "images/tablet2.png" },
  { id: 23, name: "Microsoft Surface Go", price: 649.99, category: "Tablets", image: "images/tablet3.png" },
  { id: 24, name: "Lenovo Tab P11", price: 299.99, category: "Tablets", image: "images/tablet4.png" },
  { id: 25, name: "iPad Mini", price: 499.99, category: "Tablets", image: "images/tablet5.png" },

  // Smartwatches
  { id: 26, name: "Apple Watch Series 8", price: 399.99, category: "Smartwatches", image: "images/watch1.png" },
  { id: 27, name: "Samsung Galaxy Watch 6", price: 349.99, category: "Smartwatches", image: "images/watch2.png" },
  { id: 28, name: "Fitbit Versa 4", price: 229.99, category: "Smartwatches", image: "images/watch3.png" },
  { id: 29, name: "Garmin Venu 2", price: 449.99, category: "Smartwatches", image: "images/watch4.png" },
  { id: 30, name: "Google Pixel Watch", price: 349.99, category: "Smartwatches", image: "images/watch5.png" },

  // Monitors
  { id: 31, name: "LG UltraFine 4K", price: 599.99, category: "Monitors", image: "images/monitor1.png" },
  { id: 32, name: "Dell 27” QHD", price: 349.99, category: "Monitors", image: "images/monitor2.png" },
  { id: 33, name: "Samsung Curved 32”", price: 399.99, category: "Monitors", image: "images/monitor3.png" },
  { id: 34, name: "ASUS ProArt Display", price: 499.99, category: "Monitors", image: "images/monitor4.png" },
  { id: 35, name: "Dell UltraSharp 34”", price: 799.99, category: "Monitors", image: "images/monitor5.png" },

  // Keyboards
  { id: 36, name: "Logitech MX Keys", price: 99.99, category: "Keyboards", image: "images/keyboard1.png" },
  { id: 37, name: "Razer BlackWidow", price: 129.99, category: "Keyboards", image: "images/keyboard2.png" },
  { id: 38, name: "Apple Magic Keyboard", price: 119.99, category: "Keyboards", image: "images/keyboard3.png" },
  { id: 39, name: "Corsair K95 RGB", price: 149.99, category: "Keyboards", image: "images/keyboard4.png" },
  { id: 40, name: "Logitech G Pro Keyboard", price: 129.99, category: "Keyboards", image: "images/keyboard5.png" },

  // Speakers
  { id: 41, name: "JBL Flip 6", price: 129.99, category: "Speakers", image: "images/speaker1.png" },
  { id: 42, name: "Sony SRS-XB43", price: 179.99, category: "Speakers", image: "images/speaker2.png" },
  { id: 43, name: "Bose SoundLink Flex", price: 149.99, category: "Speakers", image: "images/speaker3.png" },
  { id: 44, name: "Ultimate Ears Boom 3", price: 139.99, category: "Speakers", image: "images/speaker4.png" },
  { id: 45, name: "Bose QuietComfort Speaker", price: 199.99, category: "Speakers", image: "images/speaker5.png" },

  // Cameras
  { id: 46, name: "Canon EOS R10", price: 999.99, category: "Cameras", image: "images/camera1.png" },
  { id: 47, name: "Sony Alpha ZV-E10", price: 799.99, category: "Cameras", image: "images/camera2.png" },
  { id: 48, name: "Nikon Z30", price: 699.99, category: "Cameras", image: "images/camera3.png" },
  { id: 49, name: "Panasonic Lumix G100", price: 649.99, category: "Cameras", image: "images/camera4.png" },
  { id: 50, name: "Sony RX100 VII", price: 1199.99, category: "Cameras", image: "images/camera5.png" },

    // Drones
  { id: 51, name: "DJI Mini 3 Pro", price: 759.99, category: "Drones", image: "images/drone1.png" },
  { id: 52, name: "DJI Air 2S", price: 999.99, category: "Drones", image: "images/drone2.png" },
  { id: 53, name: "Autel EVO Nano+", price: 799.99, category: "Drones", image: "images/drone3.png" },
  { id: 54, name: "Parrot Anafi", price: 699.99, category: "Drones", image: "images/drone4.png" },
  { id: 55, name: "Ryze Tello", price: 129.99, category: "Drones", image: "images/drone5.png" },

  // Gaming
  { id: 56, name: "PlayStation 5", price: 499.99, category: "Gaming", image: "images/gaming1.png" },
  { id: 57, name: "Xbox Series X", price: 499.99, category: "Gaming", image: "images/gaming2.png" },
  { id: 58, name: "Nintendo Switch OLED", price: 349.99, category: "Gaming", image: "images/gaming3.png" },
  { id: 59, name: "Steam Deck", price: 399.99, category: "Gaming", image: "images/gaming4.png" },
  { id: 60, name: "Razer Blade 16", price: 2699.99, category: "Gaming", image: "images/gaming5.png" },
  { id: 61, name: "Logitech G502 Mouse", price: 79.99, category: "Gaming", image: "images/gaming6.png" },
  { id: 62, name: "Corsair HS80 Headset", price: 149.99, category: "Gaming", image: "images/gaming7.png" },
  { id: 63, name: "Elgato Stream Deck", price: 129.99, category: "Gaming", image: "images/gaming8.png" },
  { id: 64, name: "HyperX Alloy Keyboard", price: 99.99, category: "Gaming", image: "images/gaming9.png" },
  { id: 65, name: "Acer Predator Monitor", price: 599.99, category: "Gaming", image: "images/gaming10.png" },
  { id: 66, name: "MSI Gaming Laptop", price: 1599.99, category: "Gaming", image: "images/gaming11.png" },
  { id: 67, name: "ASUS ROG Phone 6", price: 999.99, category: "Gaming", image: "images/gaming12.png" }
];

let cart = [];
let isAdmin = false;

const categories = [...new Set(products.map(p => p.category))];

function renderCategories() {
  const list = document.getElementById('categoryList');
  list.innerHTML = '';
  categories.forEach(cat => {
    const li = document.createElement('li');
    li.innerHTML = `<button onclick="filterCategory('${cat}')">${cat}</button>`;
    list.appendChild(li);
  });
}

function filterCategory(cat) {
  const filtered = products.filter(p => p.category === cat);
  renderProducts(filtered);
}

function renderProducts(list = products) {
  const container = document.getElementById('productList');
  container.innerHTML = '';
  list.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p>Price: $${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    container.appendChild(div);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  document.getElementById('cartCount').textContent = cart.length;
}

function viewCart() {
  document.getElementById('cartPanel').classList.remove('hidden');
  const ul = document.getElementById('cartItems');
  ul.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - $${item.price}`;
    ul.appendChild(li);
  });
}

function checkout() {
  const order = {
    date: new Date().toISOString(),
    items: cart,
    total: cart.reduce((sum, item) => sum + parseFloat(item.price), 0).toFixed(2)
  };
  const blob = new Blob([JSON.stringify(order, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `order_${Date.now()}.json`;
  link.click();
  cart = [];
  document.getElementById('cartCount').textContent = '0';
  alert('Order saved and downloaded!');
}

document.getElementById('toggleMode').onclick = () => {
  document.body.classList.toggle('dark-mode');
};

document.getElementById('adminBtn').onclick = () => {
  const pwd = prompt('Enter admin password:');
  if (pwd === 'HACK') {
    isAdmin = true;
    document.getElementById('adminPanel').classList.remove('hidden');
  } else {
    isAdmin = false;
    document.getElementById('adminPanel').classList.add('hidden');
    alert('Wrong password. Admin access removed.');
  }
};

function addProduct() {
  if (!isAdmin) return;
  const name = prompt('Product name:');
  const price = parseFloat(prompt('Price:'));
  const category = prompt('Category:');
  const image = prompt('Image path (e.g., images/laptop3.png):');
  products.push({ id: products.length + 1, name, price, category, image });
  if (!categories.includes(category)) {
    categories.push(category);
    renderCategories();
  }
  renderProducts();
}

function editProduct() {
  if (!isAdmin) return;
  const id = parseInt(prompt('Product ID to edit:'));
  const product = products.find(p => p.id === id);
  if (product) {
    product.name = prompt('New name:', product.name);
    product.price = parseFloat(prompt('New price:', product.price));
    product.category = prompt('New category:', product.category);
    product.image = prompt('New image path:', product.image);
    if (!categories.includes(product.category)) {
      categories.push(product.category);
      renderCategories();
    }
    renderProducts();
  } else {
    alert('Product not found.');
  }
}

function deleteProduct() {
  if (!isAdmin) return;
  const id = parseInt(prompt('Product ID to delete:'));
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    products.splice(index, 1);
    renderProducts();
  } else {
    alert('Product not found.');
  }
}

renderCategories();
renderProducts();