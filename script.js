// Khmer marketplace application using only HTML, CSS and vanilla JS.
const STORAGE_PRODUCTS = 'kmMarketplaceProducts';
const STORAGE_USERS = 'kmMarketplaceUsers';
const STORAGE_CURRENT_USER = 'kmMarketplaceCurrentUser';
const STORAGE_THEME = 'kmMarketplaceTheme';
const STORAGE_LANG = 'kmMarketplaceLang';

const categoryList = ['All', 'Electronics', 'Clothes', 'Food', 'Vehicles', 'Home', 'Beauty'];
const productGrid = document.getElementById('productGrid');
const recommendedGrid = document.getElementById('recommendedGrid');
const categoryListEl = document.getElementById('categoryList');
const searchInput = document.getElementById('searchInput');
const showAddProduct = document.getElementById('showAddProduct');
const showAdmin = document.getElementById('showAdmin');
const closeDrawer = document.getElementById('closeDrawer');
const productDrawer = document.getElementById('productDrawer');
const productForm = document.getElementById('productForm');
const imagePreview = document.getElementById('imagePreview');
const productImage = document.getElementById('productImage');
const productName = document.getElementById('productName');
const productPrice = document.getElementById('productPrice');
const productCategory = document.getElementById('productCategory');
const productDescription = document.getElementById('productDescription');
const productContact = document.getElementById('productContact');
const detailModal = document.getElementById('detailModal');
const closeModal = document.getElementById('closeModal');
const detailImage = document.getElementById('detailImage');
const detailTitle = document.getElementById('detailTitle');
const detailCategory = document.getElementById('detailCategory');
const detailPrice = document.getElementById('detailPrice');
const detailDescription = document.getElementById('detailDescription');
const detailSeller = document.getElementById('detailSeller');
const detailTelegram = document.getElementById('detailTelegram');
const detailFacebook = document.getElementById('detailFacebook');
const authDrawer = document.getElementById('authDrawer');
const loginOpen = document.getElementById('loginOpen');
const closeAuth = document.getElementById('closeAuth');
const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');
const authForm = document.getElementById('authForm');
const authEmail = document.getElementById('authEmail');
const authPassword = document.getElementById('authPassword');
const authName = document.getElementById('authName');
const authSubmit = document.getElementById('authSubmit');
const nameField = document.getElementById('nameField');
const adminPanel = document.getElementById('adminPanel');
const closeAdmin = document.getElementById('closeAdmin');
const adminTableBody = document.getElementById('adminTableBody');
const adminStats = document.getElementById('adminStats');
const langToggle = document.getElementById('langToggle');
const themeToggle = document.getElementById('themeToggle');
const drawerTitle = document.getElementById('drawerTitle');
const heroTitle = document.getElementById('heroTitle');
const heroDesc = document.getElementById('heroDesc');
const latestTitle = document.getElementById('latestTitle');
const latestDesc = document.getElementById('latestDesc');
const recommendedTitle = document.getElementById('recommendedTitle');
const recommendedDesc = document.getElementById('recommendedDesc');
const contactTitle = document.getElementById('contactTitle');
const contactDesc = document.getElementById('contactDesc');
const authSubmitButton = document.getElementById('authSubmit');
const authEmailLabel = document.querySelector('label[for="authEmail"]');

let products = [];
let filteredCategory = 'All';
let currentLang = 'km';
let currentTheme = 'light';
let isLoginMode = true;
let uploadedImageData = null;

const translations = {
  km: {
    heroTitle: 'រកទំនិញថ្មីៗ និងលក់សម្រួល',
    heroDesc: 'ស្វែងរកទំនិញថ្មីៗ និងទំនាក់ទំនងអ្នកលក់បានស្រួលក្នុងបរិយាកាសទាន់សម័យ។',
    latestTitle: 'ផលិតផលថ្មីៗ',
    latestDesc: 'ជ្រើសរើសពីសៀវភៅផលិតផលរបស់យើង ទាំងអេឡិចត្រូនិច សម្លៀកបំពាក់ ឡាន និងម្ហូប។',
    recommendedTitle: 'ស្នើដោយ AI',
    recommendedDesc: 'ទំនិញដែលត្រូវបានជ្រើសរើសពីពេលនេះ។',
    contactTitle: 'ទំនាក់ទំនងម្ចាស់វេបសាយ',
    contactDesc: 'ដើម្បីទទួលបានជំនួយឬព័ត៌មានលំអិតអំពី Marketplace',
    productName: 'ឈ្មោះផលិតផល',
    productPrice: 'តម្លៃ (USD)',
    productCategory: 'ប្រភេទ',
    productDescription: 'ពណ៌នាសង្ខេប',
    productContact: 'ទំនាក់ទំនងអ្នកលក់',
    uploadImage: 'ផ្ទុករូបភាព',
    saveProduct: 'រក្សាទុកផលិតផល',
    login: 'ចូល',
    register: 'ចុះឈ្មោះ',
    email: 'អ៊ីមែល',
    password: 'ពាក្យសម្ងាត់',
    fullName: 'Name ពេញ',
    loginButton: 'ចូល',
    registerButton: 'ចុះឈ្មោះ',
    showAdd: 'បង្កើតផលិតផលថ្មី',
    showAdmin: 'ផ្ទាំងគ្រប់គ្រង',
    english: 'English',
    khmer: 'ភាសាខ្មែរ',
    dark: '🌙',
    light: '☀️',
  },
  en: {
    heroTitle: 'Discover new products and sell easily',
    heroDesc: 'Search fresh listings and connect with sellers in a modern Cambodian marketplace.',
    latestTitle: 'Latest Listings',
    latestDesc: 'Browse our newest items from electronics, clothes, vehicles, and food.',
    recommendedTitle: 'AI Picks',
    recommendedDesc: 'Products selected by simple recommendation logic.',
    contactTitle: 'Contact the Owner',
    contactDesc: 'Reach out for support or marketplace information.',
    productName: 'Product Name',
    productPrice: 'Price (USD)',
    productCategory: 'Category',
    productDescription: 'Description',
    productContact: 'Seller Contact',
    uploadImage: 'Upload Image',
    saveProduct: 'Save Product',
    login: 'Login',
    register: 'Register',
    email: 'Email',
    password: 'Password',
    fullName: 'Full Name',
    loginButton: 'Login',
    registerButton: 'Register',
    showAdd: 'Add New Product',
    showAdmin: 'Admin Dashboard',
    english: 'English',
    khmer: 'Khmer',
    dark: '🌙',
    light: '☀️',
  }
};

const defaultProducts = [
  {
    id: createId(),
    title: 'Smartphone Xiaomi',
    category: 'Electronics',
    price: 145,
    description: 'ទូរស័ព្ទប្រើបានល្អ មានកាំរស្មីថ្មថ្មី។',
    contact: '@saruon51',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: createId(),
    title: 'New Polo Shirt',
    category: 'Clothes',
    price: 28,
    description: 'អាវយឺតល្អស្រាបទាន់សម័យ សម្រាប់ការពាក់ប្រចាំថ្ងៃ។',
    contact: '@saruon51',
    image: 'https://images.unsplash.com/photo-1520975914242-09bc73e4ff07?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: createId(),
    title: 'Fresh Mango Box',
    category: 'Food',
    price: 18,
    description: 'ផ្លែម៉ុងហ្គោមានរសជាតិផ្កាយ ស្រស់ស្អាតពីសួន។',
    contact: '@saruon51',
    image: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: createId(),
    title: 'Used Motorbike',
    category: 'Vehicles',
    price: 520,
    description: 'ឡានម៉ូតូប្រើបាន មានក្រដាសឈ្មោះហើយ។',
    contact: '@saruon51',
    image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=800&q=80'
  }
];

function createId() {
  return `p_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function saveProducts() {
  localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(products));
}

function loadProducts() {
  const stored = localStorage.getItem(STORAGE_PRODUCTS);
  if (stored) {
    try {
      products = JSON.parse(stored);
    } catch (error) {
      products = [...defaultProducts];
    }
  } else {
    products = [...defaultProducts];
    saveProducts();
  }
}

function getUsers() {
  const stored = localStorage.getItem(STORAGE_USERS);
  return stored ? JSON.parse(stored) : [];
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
}

function setCurrentUser(user) {
  localStorage.setItem(STORAGE_CURRENT_USER, JSON.stringify(user));
}

function getCurrentUser() {
  const stored = localStorage.getItem(STORAGE_CURRENT_USER);
  return stored ? JSON.parse(stored) : null;
}

function setTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  themeToggle.textContent = translations[currentLang][theme === 'dark' ? 'light' : 'dark'];
  localStorage.setItem(STORAGE_THEME, theme);
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  langToggle.textContent = lang === 'km' ? 'English' : 'Khmer';
  localStorage.setItem(STORAGE_LANG, lang);
  applyTranslations();
}

function applyTranslations() {
  const locale = translations[currentLang];
  heroTitle.textContent = locale.heroTitle;
  heroDesc.textContent = locale.heroDesc;
  latestTitle.textContent = locale.latestTitle;
  latestDesc.textContent = locale.latestDesc;
  recommendedTitle.textContent = locale.recommendedTitle;
  recommendedDesc.textContent = locale.recommendedDesc;
  contactTitle.textContent = locale.contactTitle;
  contactDesc.textContent = locale.contactDesc;
  drawerTitle.textContent = locale.showAdd;
  productName.placeholder = locale.productName;
  productPrice.placeholder = locale.productPrice;
  productDescription.placeholder = locale.productDescription;
  productContact.placeholder = locale.productContact;
  authEmail.placeholder = locale.email;
  authPassword.placeholder = locale.password;
  authName.placeholder = locale.fullName;
  authSubmit.textContent = isLoginMode ? locale.loginButton : locale.registerButton;
  loginTab.textContent = locale.login;
  registerTab.textContent = locale.register;
  showAddProduct.textContent = locale.showAdd;
  showAdmin.textContent = locale.showAdmin;
}

function renderCategories() {
  categoryListEl.innerHTML = '';
  categoryList.forEach(cat => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'category-pill' + (cat === filteredCategory ? ' active' : '');
    button.textContent = cat;
    button.onclick = () => {
      filteredCategory = cat;
      renderProducts();
      renderCategories();
    };
    categoryListEl.appendChild(button);
  });
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = products.filter(product => {
    const matchesCategory = filteredCategory === 'All' || product.category === filteredCategory;
    const matchesSearch = [product.title, product.description, product.category, product.contact]
      .some(text => text.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  if (!visible.length) {
    productGrid.innerHTML = `<div class="empty-state"><p>No products found. Try another search or category.</p></div>`;
    return;
  }

  productGrid.innerHTML = visible.map(product => {
    return `
      <article class="product-card" data-id="${product.id}">
        <img src="${product.image}" alt="${product.title}" />
        <div class="card-body">
          <span class="category-label">${product.category}</span>
          <h3>${product.title}</h3>
          <p>${product.description.slice(0, 80)}...</p>
          <div class="price">$${product.price.toFixed(2)}</div>
        </div>
      </article>
    `;
  }).join('');

  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
      const selected = products.find(item => item.id === card.dataset.id);
      openProductDetails(selected);
    });
  });
}

function renderRecommended() {
  const shuffled = [...products].sort(() => Math.random() - 0.5).slice(0, 4);
  recommendedGrid.innerHTML = shuffled.map(product => {
    return `
      <article class="recommended-card" data-id="${product.id}">
        <img src="${product.image}" alt="${product.title}" />
        <div class="card-body">
          <span class="category-label">${product.category}</span>
          <h3>${product.title}</h3>
          <p>${product.description.slice(0, 60)}...</p>
          <div class="price">$${product.price.toFixed(2)}</div>
        </div>
      </article>
    `;
  }).join('');

  document.querySelectorAll('.recommended-card').forEach(card => {
    card.addEventListener('click', () => {
      const selected = products.find(item => item.id === card.dataset.id);
      openProductDetails(selected);
    });
  });
}

function openProductDetails(product) {
  if (!product) return;
  detailImage.src = product.image;
  detailTitle.textContent = product.title;
  detailCategory.textContent = product.category;
  detailPrice.textContent = `$${product.price.toFixed(2)}`;
  detailDescription.textContent = product.description;
  detailSeller.textContent = product.contact;
  detailTelegram.href = `https://t.me/${product.contact.replace(/^@/, '')}`;
  detailModal.classList.add('open');
}

function showDrawer() {
  productDrawer.classList.add('open');
}

function hideDrawer() {
  productDrawer.classList.remove('open');
  productForm.reset();
  imagePreview.textContent = 'Image preview';
  uploadedImageData = null;
}

function showAuth() {
  authDrawer.classList.add('open');
}

function hideAuth() {
  authDrawer.classList.remove('open');
  authForm.reset();
}

function showAdminPanel() {
  adminPanel.classList.remove('hidden');
  renderAdminPanel();
}

function hideAdminPanel() {
  adminPanel.classList.add('hidden');
}

function updateAdminStats() {
  const categories = {};
  products.forEach(product => {
    categories[product.category] = (categories[product.category] || 0) + 1;
  });

  adminStats.innerHTML = `
    <div class="admin-stat"><h3>${products.length}</h3><p>Total Products</p></div>
    ${Object.keys(categories).map(key => `<div class="admin-stat"><h3>${categories[key]}</h3><p>${key}</p></div>`).join('')}
  `;
}

function renderAdminPanel() {
  updateAdminStats();
  adminTableBody.innerHTML = products.map(product => {
    return `
      <tr>
        <td><img src="${product.image}" alt="${product.title}" /></td>
        <td>${product.title}</td>
        <td>${product.category}</td>
        <td>$${product.price.toFixed(2)}</td>
        <td>${product.contact}</td>
        <td><button data-id="${product.id}">Delete</button></td>
      </tr>
    `;
  }).join('');

  adminTableBody.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.id;
      products = products.filter(item => item.id !== id);
      saveProducts();
      renderProducts();
      renderRecommended();
      renderAdminPanel();
    });
  });
}

function toggleAuthMode(loginMode) {
  isLoginMode = loginMode;
  loginTab.classList.toggle('active', loginMode);
  registerTab.classList.toggle('active', !loginMode);
  nameField.classList.toggle('hidden', loginMode);
  authSubmit.textContent = translations[currentLang][loginMode ? 'loginButton' : 'registerButton'];
}

function handleAuthSubmit(event) {
  event.preventDefault();
  const email = authEmail.value.trim();
  const password = authPassword.value.trim();
  const users = getUsers();

  if (isLoginMode) {
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      alert('Login failed. Please check email and password.');
      return;
    }
    setCurrentUser(user);
    alert('Login successful!');
    hideAuth();
  } else {
    const name = authName.value.trim();
    if (!name) {
      alert('Please enter a full name.');
      return;
    }
    if (users.some(u => u.email === email)) {
      alert('Email already exists, try login.');
      return;
    }
    const newUser = { name, email, password };
    users.push(newUser);
    saveUsers(users);
    setCurrentUser(newUser);
    alert('Registration complete!');
    hideAuth();
  }
}

function handleProductSave(event) {
  event.preventDefault();
  const title = productName.value.trim();
  const price = parseFloat(productPrice.value);
  const category = productCategory.value;
  const description = productDescription.value.trim();
  const contact = productContact.value.trim();

  if (!title || !price || !category || !description || !contact) {
    alert('Please fill every field first.');
    return;
  }

  const image = uploadedImageData || 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=800&q=80';
  const newProduct = { id: createId(), title, category, price, description, contact, image };

  products.unshift(newProduct);
  saveProducts();
  renderProducts();
  renderRecommended();
  renderAdminPanel();
  hideDrawer();
}

function handleImagePreview(event) {
  const file = event.target.files[0];
  if (!file) {
    imagePreview.textContent = 'Image preview';
    uploadedImageData = null;
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    uploadedImageData = reader.result;
    imagePreview.innerHTML = `<img src="${uploadedImageData}" alt="Preview" style="max-width:100%; border-radius: 18px;" />`;
  };
  reader.readAsDataURL(file);
}

function initState() {
  const storedLang = localStorage.getItem(STORAGE_LANG);
  const storedTheme = localStorage.getItem(STORAGE_THEME);
  if (storedLang) currentLang = storedLang;
  if (storedTheme) currentTheme = storedTheme;
  setLanguage(currentLang);
  setTheme(currentTheme);
}

function initEvents() {
  searchInput.addEventListener('input', renderProducts);
  showAddProduct.addEventListener('click', showDrawer);
  showAdmin.addEventListener('click', showAdminPanel);
  closeDrawer.addEventListener('click', hideDrawer);
  closeModal.addEventListener('click', () => detailModal.classList.remove('open'));
  detailModal.addEventListener('click', event => {
    if (event.target === detailModal) detailModal.classList.remove('open');
  });
  loginOpen.addEventListener('click', showAuth);
  closeAuth.addEventListener('click', hideAuth);
  loginTab.addEventListener('click', () => toggleAuthMode(true));
  registerTab.addEventListener('click', () => toggleAuthMode(false));
  authForm.addEventListener('submit', handleAuthSubmit);
  productForm.addEventListener('submit', handleProductSave);
  productImage.addEventListener('change', handleImagePreview);
  closeAdmin.addEventListener('click', hideAdminPanel);
  langToggle.addEventListener('click', () => setLanguage(currentLang === 'km' ? 'en' : 'km'));
  themeToggle.addEventListener('click', () => setTheme(currentTheme === 'dark' ? 'light' : 'dark'));
  drawerTitle.textContent = translations[currentLang].showAdd;
}

function adjustSmallScreen() {
  if (window.innerWidth < 760) {
    productForm.querySelectorAll('label').forEach(label => label.classList.remove('grid-item'));
  }
}

initState();
loadProducts();
initEvents();
renderCategories();
renderProducts();
renderRecommended();
renderAdminPanel();
adjustSmallScreen();
window.addEventListener('resize', adjustSmallScreen);
