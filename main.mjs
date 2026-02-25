// ========================================
//  GLOBAL DATA
// ========================================

const cakes = [
    { id: 1, name: 'Chocolate Fudge', price: 20, emoji: '🍫', category: 'chocolate', allergens: ['dairy', 'gluten'], nutrition: { calories: 350, fat: 15, sugar: 30 }, vegan: false, glutenFree: false, rating: 4.5, reviewCount: 12, views: 0 },
    { id: 2, name: 'Strawberry Delight', price: 18, emoji: '🍓', category: 'fruit', allergens: ['dairy'], nutrition: { calories: 280, fat: 10, sugar: 25 }, vegan: false, glutenFree: true, rating: 4.2, reviewCount: 8, views: 0 },
    { id: 3, name: 'Vanilla Cream', price: 15, emoji: '🍦', category: 'classic', allergens: ['dairy', 'gluten'], nutrition: { calories: 320, fat: 14, sugar: 28 }, vegan: false, glutenFree: false, rating: 4.0, reviewCount: 15, views: 0 },
    { id: 4, name: 'Red Velvet', price: 22, emoji: '❤️', category: 'classic', allergens: ['dairy', 'gluten'], nutrition: { calories: 400, fat: 20, sugar: 35 }, vegan: false, glutenFree: false, rating: 4.7, reviewCount: 20, views: 0 },
    { id: 5, name: 'Carrot Walnut', price: 19, emoji: '🥕', category: 'healthy', allergens: ['nuts', 'gluten'], nutrition: { calories: 300, fat: 12, sugar: 20 }, vegan: false, glutenFree: false, rating: 4.3, reviewCount: 9, views: 0 },
    { id: 6, name: 'Lemon Drizzle', price: 17, emoji: '🍋', category: 'fruit', allergens: ['gluten'], nutrition: { calories: 260, fat: 8, sugar: 22 }, vegan: false, glutenFree: false, rating: 4.1, reviewCount: 7, views: 0 },
    { id: 7, name: 'Black Forest', price: 24, emoji: '🍒', category: 'chocolate', allergens: ['dairy', 'gluten'], nutrition: { calories: 420, fat: 18, sugar: 38 }, vegan: false, glutenFree: false, rating: 4.6, reviewCount: 14, views: 0 },
    { id: 8, name: 'Cheesecake', price: 21, emoji: '🧀', category: 'classic', allergens: ['dairy', 'gluten'], nutrition: { calories: 450, fat: 25, sugar: 30 }, vegan: false, glutenFree: false, rating: 4.4, reviewCount: 18, views: 0 },
    { id: 9, name: 'Funfetti', price: 23, emoji: '🎉', category: 'classic', allergens: ['dairy', 'gluten'], nutrition: { calories: 380, fat: 16, sugar: 32 }, vegan: false, glutenFree: false, rating: 4.2, reviewCount: 11, views: 0 },
    { id: 10, name: 'Coconut Cream', price: 20, emoji: '🥥', category: 'fruit', allergens: ['dairy'], nutrition: { calories: 340, fat: 18, sugar: 26 }, vegan: false, glutenFree: true, rating: 4.0, reviewCount: 6, views: 0 },
    { id: 11, name: 'Mocha', price: 22, emoji: '☕', category: 'chocolate', allergens: ['dairy', 'gluten'], nutrition: { calories: 360, fat: 16, sugar: 28 }, vegan: false, glutenFree: false, rating: 4.3, reviewCount: 10, views: 0 },
    { id: 12, name: 'Vegan Berry', price: 25, emoji: '🫐', category: 'healthy', allergens: [], nutrition: { calories: 220, fat: 5, sugar: 18 }, vegan: true, glutenFree: true, rating: 4.8, reviewCount: 5, views: 0 }
];

const articles = [
    { title: '10 Tips for Perfect Buttercream', body: 'Achieve smooth, fluffy buttercream every time with these expert tips: use room-temperature butter, sift your powdered sugar, and whip for at least 5 minutes. Add cream a tablespoon at a time and keep the mixer on medium-high.' },
    { title: 'The Science of Baking Soda vs. Powder', body: 'Baking soda needs an acid to activate; baking powder contains its own acid. Learn when to use each for light, airy cakes. Using the wrong leavening agent is one of the most common baking mistakes.' },
    { title: 'How to Prevent a Dry Cake', body: 'Avoid overmixing, measure flour correctly using the spoon-and-level method, and try adding a tablespoon of oil or yogurt for extra moisture. Also avoid overbaking — start checking a few minutes early.' },
    { title: 'Creative Cake Decorating Ideas', body: 'From ombré frosting to edible flowers, discover simple ways to make your cakes look professional. Try geometric fondant shapes, mirror glaze, or a simple naked cake with rustic exposed sides.' },
    { title: 'Understanding Cake Flour', body: 'Cake flour has lower protein content, resulting in tender crumbs. You can substitute it with all-purpose flour and cornstarch: for every cup of cake flour, use ¾ cup all-purpose + 2 tbsp cornstarch.' },
    { title: 'The Best Frosting for Every Cake', body: 'Match your cake with the perfect frosting: cream cheese for carrot cake, ganache for chocolate, and Swiss meringue for light sponges. Italian meringue is more stable in heat; ermine frosting is less sweet.' }
];

// Fallback recipes in case API is unavailable

const fallbackRecipes = [
    { name: 'Classic Victoria Sponge', description: 'A light and airy British classic with jam and cream.', ingredients: ['200g butter', '200g caster sugar', '4 eggs', '200g self-raising flour', '2 tsp vanilla'] },
    { name: 'Chocolate Lava Cake', description: 'A rich chocolate dessert with a molten center.', ingredients: ['100g dark chocolate', '100g butter', '2 eggs', '2 egg yolks', '50g sugar', '2 tbsp flour'] },
    { name: 'Lemon Drizzle Cake', description: 'A moist citrus cake with a tangy sugar glaze.', ingredients: ['225g butter', '225g sugar', '4 eggs', '225g flour', '2 lemons', '100g icing sugar'] },
    { name: 'Carrot Cake', description: 'Spiced cake with cream cheese frosting.', ingredients: ['3 eggs', '300g sugar', '200ml oil', '300g flour', '2 tsp cinnamon', '300g grated carrots'] },
    { name: 'Cheesecake (No-Bake)', description: 'Creamy no-bake cheesecake with biscuit base.', ingredients: ['300g cream cheese', '200ml cream', '150g biscuits', '75g butter', '3 tbsp sugar', '1 lemon'] },
    { name: 'Banana Loaf', description: 'Moist banana bread great for afternoon tea.', ingredients: ['3 ripe bananas', '150g sugar', '225g flour', '2 eggs', '60g butter', '1 tsp baking soda'] },
    { name: 'Red Velvet Cupcakes', description: 'Classic red velvet with cream cheese frosting.', ingredients: ['250g flour', '200g sugar', '2 tbsp cocoa', '120ml oil', '240ml buttermilk', 'red food colouring'] },
    { name: 'Black Forest Gateau', description: 'German classic with cherries and cream.', ingredients: ['3 eggs', '225g sugar', '100g flour', '50g cocoa', '1 jar cherries', '400ml whipping cream'] },
    { name: 'Almond & Orange Cake', description: 'Flourless almond cake with orange zest.', ingredients: ['200g ground almonds', '200g sugar', '4 eggs', '2 oranges zested', '1 tsp baking powder', 'pinch salt'] }
];

const promoCodes = { 'SPRING15': 15, 'CAKE10': 10 };
let appliedPromo = null;
let appliedGiftCard = null;
let pointsRedeemed = 0;
let tipAmount = 0;
let notifications = [];
let galleryImages = (() => {
    try { return JSON.parse(localStorage.getItem('sb_gallery')) || []; }
    catch { return []; }
})();

// ========================================
//  FLOATING ELEMENTS
// ========================================

function createFloatingElements() {
    const container = document.getElementById('floatingElements');
    for (let i = 0; i < 30; i++) {
        const el = document.createElement('div');
        el.className = 'float-item';
        if (Math.random() > 0.5) { el.innerHTML = '❤️'; el.classList.add('heart'); }
        else { el.innerHTML = ['✨', '🍰', '🧁'][Math.floor(Math.random() * 3)]; el.classList.add('sprinkle'); }
        el.style.left = Math.random() * 100 + '%';
        el.style.animationDuration = (8 + Math.random() * 12) + 's';
        el.style.animationDelay = Math.random() * 5 + 's';
        el.style.fontSize = (15 + Math.random() * 20) + 'px';
        container.appendChild(el);
    }
}

// ========================================
//  SOUND (Web Audio API)
// ========================================

let audioCtx = null;
function playSound(type) {
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const resume = audioCtx.state === 'suspended' ? audioCtx.resume() : Promise.resolve();
        resume.then(() => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.frequency.value = type === 'checkout' ? 660 : 500;
            gain.gain.value = 0.08;
            osc.start();
            osc.stop(audioCtx.currentTime + 0.06);
        });
    } catch (e) { /* silent */ }
}

// ========================================
//  PRICE LABEL
// ========================================

function updatePriceLabel() {
    const el = document.getElementById('priceValue');
    const val = document.getElementById('priceFilter').value;
    if (el) el.textContent = '$' + val;
}

// ========================================
//  NAVIGATION
// ========================================

function showSection(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(id);
    if (!target) { console.warn('Section not found:', id); return; }
    target.classList.add('active');
    updateUI();
    const actions = {
        recipes: () => { loadRecipes(); loadArticles(); updateRecipeOfWeek(); },
        cart: renderCart,
        wallet: () => { displayBalance(); renderTransactions(); },
        wishlist: renderWishlist,
        orders: renderOrders,
        profile: loadProfile,
        addresses: renderAddresses,
        giftcards: renderGiftCards,
        compare: populateCompareSelects,
        achievements: renderBadges,
        gallery: renderGallery,
        trivia: loadTrivia
    };
    if (actions[id]) actions[id]();
}

// ========================================
//  USER HELPERS
// ========================================

function getUsers() { try { return JSON.parse(localStorage.getItem('sweet_users')) || []; } catch { return []; } }
function saveUsers(u) { localStorage.setItem('sweet_users', JSON.stringify(u)); }
function getCurrentUser() { try { return JSON.parse(localStorage.getItem('sweet_current_user')); } catch { return null; } }
function setCurrentUser(u) { localStorage.setItem('sweet_current_user', JSON.stringify(u)); }

function updateUser(updatedUser) {
    const users = getUsers();
    const idx = users.findIndex(u => u.email === updatedUser.email);
    if (idx !== -1) { users[idx] = updatedUser; saveUsers(users); }
    setCurrentUser(updatedUser);
}

function updateUI() {
    const user = getCurrentUser();
    const greeting = document.getElementById('userGreeting');
    const loginBtn = document.getElementById('loginBtn');
    if (user) {
        greeting.textContent = '👋 ' + user.name.split(' ')[0];
        loginBtn.innerHTML = '🚪 <span class="nav-label">Logout</span>';
        loginBtn.onclick = logout;
    } else {
        greeting.textContent = '';
        loginBtn.innerHTML = '🔑 <span class="nav-label">Login</span>';
        loginBtn.onclick = () => showSection('login');
    }
}

// ── Active nav highlight ──

function setActiveNav(id) {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active-nav'));
    const el = document.getElementById('nav-' + id);
    if (el) el.classList.add('active-nav');
    const inOthers = ['wishlist', 'addresses', 'giftcards', 'achievements', 'gallery'];
    if (inOthers.includes(id)) document.getElementById('othersBtn')?.classList.add('active-nav');
}

// ── gotoSection wrapper ──

function gotoSection(id) {
    showSection(id);
    setActiveNav(id);
    closeDropdown();
}

// ── Dropdown ──

function toggleDropdown() {
    const menu = document.getElementById('dropMenu');
    const caret = document.getElementById('dropCaret');
    if (!menu) return;
    const open = menu.classList.toggle('open');
    if (caret) caret.classList.toggle('up', open);
}

function closeDropdown() {
    document.getElementById('dropMenu')?.classList.remove('open');
    const caret = document.getElementById('dropCaret');
    if (caret) caret.classList.remove('up');
}

document.addEventListener('click', e => {
    const dd = document.getElementById('othersDropdown');
    if (dd && !dd.contains(e.target)) closeDropdown();
});

// ══ SPECIAL OFFERS (logo click) ══════════════════

const OFFER_CARDS = [
    { emoji: '🍫', name: 'Chocolate Fudge', id: 1, was: 20, pct: 20, desc: 'Rich fudgy ganache — our bestseller!', bg: 'linear-gradient(135deg,#fce4ec,#f8bbd0)' },
    { emoji: '🍒', name: 'Black Forest', id: 7, was: 24, pct: 15, desc: 'Cherries, cream & chocolate layers!', bg: 'linear-gradient(135deg,#fce4ec,#ffcdd2)' },
    { emoji: '🫐', name: 'Vegan Berry', id: 12, was: 25, pct: 10, desc: 'Plant-based & gluten-free goodness!', bg: 'linear-gradient(135deg,#ede7f6,#d1c4e9)' },
    { emoji: '❤️', name: 'Red Velvet', id: 4, was: 22, pct: 12, desc: 'Dreamy cream cheese frosting!', bg: 'linear-gradient(135deg,#fff3e0,#ffe0b2)' },
    { emoji: '🎉', name: 'Funfetti', id: 9, was: 23, pct: 8, desc: 'Rainbow sprinkle celebration cake!', bg: 'linear-gradient(135deg,#e8f5e9,#c8e6c9)' },
    { emoji: '☕', name: 'Mocha', id: 11, was: 22, pct: 10, desc: 'Coffee + chocolate = pure bliss!', bg: 'linear-gradient(135deg,#fff8e1,#ffecb3)' },
];

function openOffers() {
    const grid = document.getElementById('offerGrid');
    if (grid) {
        grid.innerHTML = OFFER_CARDS.map(o => {
            const now = (o.was * (1 - o.pct / 100)).toFixed(2);
            return `
        <div class="offer-card" style="background:${o.bg};" onclick="closeOffers(); addToCart(${o.id})">
          <span class="offer-badge">${o.pct}% OFF</span>
          <div class="offer-emoji">${o.emoji}</div>
          <div class="offer-name">${o.name}</div>
          <div class="offer-was">was $${o.was}</div>
          <div class="offer-now">$${now}</div>
          <div class="offer-desc">${o.desc}</div>
          <div style="margin-top:0.6rem;"><span style="font-size:0.72rem;font-weight:600;padding:0.2rem 0.7rem;border-radius:20px;background:rgba(255,77,109,0.15);color:#ff4d6d;">Tap to add 🛒</span></div>
        </div>`;
        }).join('');
    }
    const banner = document.getElementById('offerBanner');
    if (banner) {
        banner.style.background = 'linear-gradient(135deg,#fce4ec,#f8bbd0)';
        banner.innerHTML = `<p style="font-size:1.05rem;font-weight:700;margin-bottom:0.3rem;">🌸 Spring Sale is ON!</p>
      <p style="font-size:0.88rem;">Use <strong>SPRING15</strong> for 15% off · <strong>CAKE10</strong> for 10% off · Ends Sunday! 🎉</p>`;
    }
    const modal = document.getElementById('offersModal');
    if (modal) { modal.classList.add('open'); document.body.style.overflow = 'hidden'; }
}

function closeOffers() {
    document.getElementById('offersModal')?.classList.remove('open');
    document.body.style.overflow = '';
}

function copyCode(code) {
    navigator.clipboard?.writeText(code).catch(() => { });
    addNotification('✅ Code "' + code + '" copied! Apply it at checkout.');
}

function logout() {
    localStorage.removeItem('sweet_current_user');
    showSection('home');
    updateUI();
}

// ========================================
//  NOTIFICATIONS
// ========================================

function addNotification(msg) {
    notifications.unshift({ msg, time: new Date().toLocaleTimeString() });
    if (notifications.length > 10) notifications.pop();
    renderNotifications();
    // show red dot on bell
    const dot = document.getElementById('notifDot');
    if (dot) dot.classList.add('show');
}

function renderNotifications() {
    const list = document.getElementById('notificationList');
    if (!list) return;
    list.innerHTML = notifications.map(n => `<div class="notification-item">${n.msg} <small style="opacity:0.6;">${n.time}</small></div>`).join('');
}

function toggleNotifications() {
    document.getElementById('notificationPanel').classList.toggle('show');
    // hide dot when opened
    const dot = document.getElementById('notifDot');
    if (dot) dot.classList.remove('show');
}

function clearNotifications() {
    notifications = [];
    renderNotifications();
}

// ========================================
//  AUTH
// ========================================

function generateReferralCode() { return 'SWEET' + Math.random().toString(36).substring(2, 8).toUpperCase(); }

function signup() {
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const referral = document.getElementById('signupReferral').value.trim();
    if (!name || !email || !password) return alert('Please fill all fields.');
    const users = getUsers();
    if (users.find(u => u.email === email)) return alert('Email already registered.');
    let bonus = 0;
    if (referral) {
        const ref = users.find(u => u.referralCode === referral);
        if (ref) { ref.balance = (ref.balance || 0) + 5; updateUser(ref); bonus = 5; addNotification('Referral bonus applied!'); }
    }
    const newUser = {
        name, email, password, balance: bonus, points: 0,
        wishlist: [], orders: [], transactions: [], reviews: [],
        addresses: [], giftCards: [], savedRecipes: [], recipeRatings: {},
        referralCode: generateReferralCode(), achievements: [],
        birthday: null, viewHistory: []
    };
    users.push(newUser);
    saveUsers(users);
    setCurrentUser(newUser);
    alert('Account created! Welcome 🎉');
    showSection('home');
    updateUI();
}

function login() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const found = getUsers().find(u => u.email === email && u.password === password);
    if (found) { setCurrentUser(found); showSection('home'); updateUI(); addNotification('Welcome back, ' + found.name.split(' ')[0] + '!'); }
    else alert('Invalid email or password.');
}

// ========================================
//  PROFILE
// ========================================

function loadProfile() {
    const user = getCurrentUser();
    if (!user) { showSection('login'); return; }
    document.getElementById('profileName').value = user.name;
    document.getElementById('profileEmail').value = user.email;
    document.getElementById('profileBirthday').value = user.birthday || '';
    document.getElementById('profilePoints').value = user.points || 0;
    document.getElementById('profileTier').value = getUserTier(user);
    document.getElementById('referralCode').value = user.referralCode || '';
}

function updateProfile() {
    const user = getCurrentUser();
    if (!user) return;
    const newName = document.getElementById('profileName').value.trim();
    const newEmail = document.getElementById('profileEmail').value.trim();
    const newBirthday = document.getElementById('profileBirthday').value;
    if (!newName || !newEmail) return alert('Name and email cannot be empty.');
    user.name = newName; user.email = newEmail; user.birthday = newBirthday;
    updateUser(user);
    alert('Profile updated!');
    updateUI();
}

function deleteAccount() {
    if (!confirm('Delete your account? This cannot be undone.')) return;
    const user = getCurrentUser();
    if (!user) return;
    saveUsers(getUsers().filter(u => u.email !== user.email));
    logout();
}

function copyReferral() {
    const code = document.getElementById('referralCode');
    code.select();
    document.execCommand('copy');
    alert('Copied to clipboard!');
}

function getUserTier(user) {
    const spent = (user.orders || []).reduce((s, o) => s + (o.total || 0), 0);
    if (spent >= 500) return 'Gold 🏆';
    if (spent >= 200) return 'Silver 🥈';
    if (spent >= 50) return 'Bronze 🥉';
    return 'Newbie ✨';
}

function checkBirthday() {
    const user = getCurrentUser();
    if (!user || !user.birthday) return;
    const today = new Date().toISOString().slice(5, 10);
    if (user.birthday.slice(5, 10) === today) {
        user.balance = (user.balance || 0) + 5;
        updateUser(user);
        addNotification('🎂 Happy Birthday, ' + user.name.split(' ')[0] + '! +$5 credit!');
    }
}

// ========================================
//  WALLET
// ========================================

function displayBalance() {
    const user = getCurrentUser();
    document.getElementById('walletBalance').textContent = user ? user.balance.toFixed(2) : '0.00';
    document.getElementById('pointsBalance').textContent = user ? (user.points || 0) : '0';
}

function addTransaction(user, type, amount) {
    if (!user.transactions) user.transactions = [];
    user.transactions.unshift({ type, amount, date: new Date().toLocaleString() });
    if (user.transactions.length > 20) user.transactions.pop();
}

function renderTransactions() {
    const user = getCurrentUser();
    const list = document.getElementById('transactionList');
    if (!list) return;
    const txns = user?.transactions || [];
    list.innerHTML = txns.length ? txns.map(t => `<li><span>${t.type}</span><span>$${Number(t.amount).toFixed(2)}</span><small>${t.date}</small></li>`).join('') : '<li>No transactions yet</li>';
}

function addFunds() {
    const user = getCurrentUser();
    if (!user) { showSection('login'); return; }
    user.balance = (user.balance || 0) + 10;
    addTransaction(user, 'deposit', 10);
    updateUser(user);
    displayBalance();
    renderTransactions();
    addNotification('Added $10 to wallet 💰');
}

function spendFunds() {
    const user = getCurrentUser();
    if (!user) return;
    if ((user.balance || 0) < 5) return alert('Insufficient balance.');
    user.balance -= 5;
    addTransaction(user, 'withdrawal', -5);
    updateUser(user);
    displayBalance();
    renderTransactions();
}

// ========================================
//  HOME CAKES
// ========================================

function renderHomeCakes(filtered) {
    const list = document.getElementById('cake-list');
    if (!list) return;
    const user = getCurrentUser();
    const wishlist = user?.wishlist || [];

    const maxPrice = parseFloat(document.getElementById('priceFilter')?.value || 50);
    const diet = document.getElementById('dietFilter')?.value || '';
    const minRating = parseFloat(document.getElementById('ratingFilter')?.value || 0);

    const src = filtered || cakes;
    const shown = src.filter(c =>
        c.price <= maxPrice &&
        (diet === '' || (diet === 'vegan' ? c.vegan : c.glutenFree)) &&
        (c.rating || 0) >= minRating
    );

    if (!shown.length) { list.innerHTML = '<p style="text-align:center;grid-column:1/-1;">No cakes match your filters 😢</p>'; return; }

    list.innerHTML = shown.map(c => {
        const loved = wishlist.includes(c.id);

        // FIX: use fa-wheat-awn (valid FA6 icon) instead of fa-wheat

        const icons = c.allergens.map(a => {
            if (a === 'dairy') return '🐄';
            if (a === 'gluten') return '🌾';
            if (a === 'nuts') return '🌱';
            return '';
        }).join(' ');

        return `
      <div class="cake-card">
        <span class="wish-heart" onclick="toggleWishlist(${c.id})" style="position:absolute;top:12px;right:12px;font-size:1.4rem;cursor:pointer;">${loved ? '❤️' : '🤍'}</span>
        <div class="cake-icon">${c.emoji}</div>
        <h3>${c.name}</h3>
        <p>$${c.price}</p>
        <div style="font-size:0.9rem;">⭐ ${c.rating} (${c.reviewCount})</div>
        <div class="allergen-icons">${icons}</div>
        <div style="display:flex; gap:0.4rem; justify-content:center; flex-wrap:wrap; margin-top:0.5rem;">
          <button class="btn small" onclick="addToCart(${c.id})">🛒 add</button>
          <button class="btn small secondary" onclick="showNutrition(${c.id})">ℹ️ info</button>
        </div>
      </div>`;
    }).join('');
}

function filterCakes() {
    const text = document.getElementById('searchInput').value.toLowerCase();
    const cat = document.getElementById('categoryFilter').value;
    const filtered = cakes.filter(c =>
        c.name.toLowerCase().includes(text) && (cat === '' || c.category === cat)
    );
    renderHomeCakes(filtered);
}

function showNutrition(id) {
    const cake = cakes.find(c => c.id === id);
    if (!cake) return;
    cake.views = (cake.views || 0) + 1;
    document.getElementById('modalBody').innerHTML = `
    <h2>${cake.emoji} ${cake.name}</h2>
    <p><strong>Price:</strong> $${cake.price}</p>
    <p><strong>Category:</strong> ${cake.category}</p>
    <p><strong>Calories:</strong> ${cake.nutrition.calories} kcal</p>
    <p><strong>Fat:</strong> ${cake.nutrition.fat}g</p>
    <p><strong>Sugar:</strong> ${cake.nutrition.sugar}g</p>
    <p><strong>Vegan:</strong> ${cake.vegan ? 'Yes ✅' : 'No'}</p>
    <p><strong>Gluten-free:</strong> ${cake.glutenFree ? 'Yes ✅' : 'No'}</p>
    <p><strong>Views:</strong> ${cake.views}</p>
    <button class="btn" style="margin-top:1rem;" onclick="addToCart(${cake.id}); closeModal();">Add to cart</button>
  `;
    document.getElementById('modal').classList.add('active');
}

// ========================================
//  WISHLIST
// ========================================

function toggleWishlist(id) {
    const user = getCurrentUser();
    if (!user) { showSection('login'); return; }
    if (!user.wishlist) user.wishlist = [];
    const idx = user.wishlist.indexOf(id);
    if (idx === -1) { user.wishlist.push(id); addNotification('Added to wishlist ❤️'); }
    else user.wishlist.splice(idx, 1);
    updateUser(user);
    filterCakes();
    if (document.getElementById('wishlist').classList.contains('active')) renderWishlist();
}

function renderWishlist() {
    const user = getCurrentUser();
    const container = document.getElementById('wishlistContainer');
    if (!container) return;
    if (!user?.wishlist?.length) { container.innerHTML = '<p style="text-align:center;">Your wishlist is empty 💔</p>'; return; }
    const wCakes = cakes.filter(c => user.wishlist.includes(c.id));
    container.innerHTML = wCakes.map(c => `
    <div class="wishlist-card">
      🗑️
      <div class="cake-icon">${c.emoji}</div>
      <h3>${c.name}</h3>
      <p>$${c.price}</p>
      <div style="display:flex; gap:0.4rem; justify-content:center; flex-wrap:wrap;">
        <button class="btn small" onclick="addToCart(${c.id})">🛒 add to cart</button>
        <button class="btn small secondary" onclick="shareWishlistItem('${c.name}')">📤 share</button>
      </div>
    </div>
  `).join('');
}

function exportWishlist() {
    const user = getCurrentUser();
    if (!user) return alert('Please log in first.');
    const blob = new Blob([JSON.stringify(user.wishlist)], { type: 'application/json' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'wishlist.json' });
    a.click();
}

function importWishlist() {
    const input = Object.assign(document.createElement('input'), { type: 'file', accept: '.json' });
    input.onchange = e => {
        const reader = new FileReader();
        reader.onload = ev => {
            try {
                const wl = JSON.parse(ev.target.result);
                const user = getCurrentUser();
                if (!user) return;
                user.wishlist = wl;
                updateUser(user);
                renderWishlist();
                alert('Wishlist imported!');
            } catch { alert('Invalid JSON file.'); }
        };
        reader.readAsText(e.target.files[0]);
    };
    input.click();
}

function shareWishlistItem(name) {
    prompt('Share this link:', 'https://sweetbites.com/wishlist?item=' + encodeURIComponent(name));
}

// ========================================
//  CART
// ========================================

function getCartKey() { const u = getCurrentUser(); return u ? 'cart_' + u.email : 'cart_guest'; }
function getCart() { try { return JSON.parse(localStorage.getItem(getCartKey())) || []; } catch { return []; } }
function saveCart(c) { localStorage.setItem(getCartKey(), JSON.stringify(c)); }

function addToCart(id, customizations = null) {
    const user = getCurrentUser();
    if (!user) { showSection('login'); return; }
    const cake = cakes.find(c => c.id === id);
    if (!cake) return;
    let price = cake.price;
    if (customizations) {
        if ((customizations.layers || 1) > 1) price += (customizations.layers - 1) * 5;
        if (customizations.filling && customizations.filling !== 'none') price += 2;
        if (customizations.diet === 'vegan') price += 3;
        if (customizations.diet === 'gluten-free') price += 2;
    }
    const cart = getCart();
    const key = id + '_' + JSON.stringify(customizations);
    const existing = cart.find(i => i._key === key);
    if (existing) existing.quantity += 1;
    else cart.push({ _key: key, id, name: cake.name, price, quantity: 1, emoji: cake.emoji, customizations, note: '' });
    saveCart(cart);
    playSound('click');
    addNotification(cake.name + ' added to cart 🛒');
    confettiEffect();
}

function confettiEffect() {
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const el = Object.assign(document.createElement('div'), { textContent: '🎉' });
            Object.assign(el.style, { position: 'fixed', left: Math.random() * 100 + 'vw', top: '-20px', fontSize: '28px', zIndex: '200', animation: 'fall 1.8s linear forwards', pointerEvents: 'none' });
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 1900);
        }, i * 120);
    }
}

function renderCart() {
    const cart = getCart();
    const cCont = document.getElementById('cartContainer');
    const subtotalEl = document.getElementById('cartSubtotal');
    const totalEl = document.getElementById('cartTotal');
    const discEl = document.getElementById('discountAmount');
    const ptEl = document.getElementById('pointsUsed');
    const gcEl = document.getElementById('giftCardDiscount');
    if (!cCont) return;

    if (!cart.length) {
        cCont.innerHTML = '<p style="text-align:center;">Your cart feels light 🍃 — add some sweets!</p>';
        [subtotalEl, totalEl].forEach(el => { if (el) el.textContent = '0.00'; });
        [discEl, ptEl].forEach(el => { if (el) el.textContent = '0'; });
        if (gcEl) gcEl.textContent = '0.00';
        return;
    }

    let subtotal = 0;
    let html = cart.map((item, idx) => {
        subtotal += item.price * item.quantity;
        const custText = item.customizations
            ? `<br><small style="opacity:0.7;">${item.customizations.layers || 1} layers · ${item.customizations.filling || 'no filling'} · ${item.customizations.diet || 'regular'}</small>`
            : '';
        return `
      <div class="cart-item">
        <div><strong>${item.emoji} ${item.name}</strong>${custText}</div>
        <span>$${item.price.toFixed(2)} ea</span>
        <input type="number" min="1" value="${item.quantity}" style="width:60px;" onchange="updateQuantity(${idx}, this.value)">
        <textarea placeholder="Special note" rows="1" style="width:120px; resize:none;" onchange="addNote(${idx}, this.value)">${item.note || ''}</textarea>
        <button class="btn small secondary" onclick="removeItem(${idx})"></button>
      </div>`;
    }).join('');
    cCont.innerHTML = html;

    const user = getCurrentUser();
    const discount = appliedPromo ? subtotal * appliedPromo.discount / 100 : 0;
    const gcDiscount = appliedGiftCard ? appliedGiftCard.amount : 0;
    let ptDiscount = 0;
    if (user && pointsRedeemed > 0) {
        ptDiscount = Math.min(Math.floor(Math.min(pointsRedeemed, user.points || 0) / 100) * 5, Math.max(0, subtotal - discount - gcDiscount));
    }
    const total = Math.max(0, subtotal - discount - gcDiscount - ptDiscount + tipAmount);

    if (subtotalEl) subtotalEl.textContent = subtotal.toFixed(2);
    if (discEl) discEl.textContent = appliedPromo ? appliedPromo.discount : '0';
    if (gcEl) gcEl.textContent = gcDiscount.toFixed(2);
    if (ptEl) ptEl.textContent = pointsRedeemed;
    if (totalEl) totalEl.textContent = total.toFixed(2);
}

function updateQuantity(idx, qty) {
    const cart = getCart();
    cart[idx].quantity = Math.max(1, parseInt(qty) || 1);
    saveCart(cart);
    renderCart();
}

function addNote(idx, note) {
    const cart = getCart();
    cart[idx].note = note;
    saveCart(cart);
}

function removeItem(idx) {
    const cart = getCart();
    cart.splice(idx, 1);
    saveCart(cart);
    renderCart();
}

function clearCart() {
    if (!confirm('Empty your cart?')) return;
    saveCart([]);
    appliedPromo = null; appliedGiftCard = null; pointsRedeemed = 0; tipAmount = 0;
    renderCart();
}

function applyPromo() {
    const code = document.getElementById('promoCode').value.trim().toUpperCase();
    if (promoCodes[code]) {
        appliedPromo = { code, discount: promoCodes[code] };
        addNotification('Promo applied: ' + code + ' (' + promoCodes[code] + '% off)');
        renderCart();
    } else alert('Invalid promo code. Try SPRING15 or CAKE10.');
}

function applyGiftCard() {
    const code = document.getElementById('giftCardCode').value.trim();
    const user = getCurrentUser();
    if (!user) return;
    const gc = user.giftCards?.find(g => g.code === code && !g.used);
    if (gc) {
        appliedGiftCard = { code, amount: gc.amount };
        gc.used = true;
        updateUser(user);
        addNotification('Gift card $' + gc.amount + ' applied!');
        renderCart();
    } else alert('Invalid or already used gift card.');
}

function updatePointsRedemption() {
    const user = getCurrentUser();
    if (!user) { alert('Please log in first.'); return; }
    let pts = parseInt(document.getElementById('pointsToRedeem').value) || 0;
    pts = Math.min(pts, user.points || 0);
    pts = Math.floor(pts / 100) * 100;
    document.getElementById('pointsToRedeem').value = pts;
    pointsRedeemed = pts;
    renderCart();
}

function updateTip() {
    tipAmount = parseFloat(document.getElementById('tipAmount').value) || 0;
    renderCart();
}

function checkout() {
    const user = getCurrentUser();
    if (!user) { showSection('login'); return; }
    const cart = getCart();
    if (!cart.length) return alert('Your cart is empty.');
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const discount = appliedPromo ? subtotal * appliedPromo.discount / 100 : 0;
    const gcDiscount = appliedGiftCard ? appliedGiftCard.amount : 0;
    const ptDiscount = pointsRedeemed > 0 ? Math.min(Math.floor(Math.min(pointsRedeemed, user.points || 0) / 100) * 5, subtotal - discount - gcDiscount) : 0;
    const total = Math.max(0, subtotal - discount - gcDiscount - ptDiscount + tipAmount);

    if ((user.balance || 0) < total) return alert('Insufficient wallet balance. Need $' + total.toFixed(2) + '. Please add funds in Wallet.');

    user.balance = (user.balance - total);
    user.points = Math.max(0, (user.points || 0) - pointsRedeemed) + Math.floor(total);
    addTransaction(user, 'purchase', -total);

    if (!user.orders) user.orders = [];
    const deliveryDate = document.getElementById('deliveryDate')?.value || 'Not specified';
    const giftMsg = document.getElementById('giftMessage')?.value || '';
    const address = user.addresses?.find(a => a.default)?.line1 || user.addresses?.[0]?.line1 || 'No address on file';

    user.orders.push({
        date: new Date().toLocaleString(),
        items: cart.map(i => ({ id: i.id, name: i.name, quantity: i.quantity, price: i.price, customizations: i.customizations })),
        total, deliveryDate, giftMessage: giftMsg, address, status: 'pending'
    });

    if (!user.achievements) user.achievements = [];
    if (user.orders.length >= 1 && !user.achievements.includes('first_order')) {
        user.achievements.push('first_order');
        addNotification('🏆 Achievement unlocked: First Order!');
    }
    if (user.orders.length >= 5 && !user.achievements.includes('cake_master')) {
        user.achievements.push('cake_master');
        addNotification('🏆 Achievement unlocked: Cake Master!');
    }

    updateUser(user);
    saveCart([]);
    appliedPromo = null; appliedGiftCard = null; pointsRedeemed = 0; tipAmount = 0;
    playSound('checkout');
    addNotification('✅ Order placed! Total: $' + total.toFixed(2));
    alert('Order placed! 🎉 Thank you for your order.');
    renderCart();
    displayBalance();
}

function printOrder() {
    const cart = getCart();
    if (!cart.length) return alert('Cart is empty.');
    const win = window.open('', '_blank');
    win.document.write('<h1>Sweet Bites — Order Summary</h1>');
    cart.forEach(i => win.document.write(`<p>${i.emoji} ${i.name} x${i.quantity} = $${(i.price * i.quantity).toFixed(2)}</p>`));
    win.print();
}

// ========================================
//  ORDERS
// ========================================

const ORDER_STATUSES = ['pending', 'baking', 'out for delivery', 'delivered'];

function renderOrders() {
    const user = getCurrentUser();
    const container = document.getElementById('ordersList');
    if (!container) return;
    if (!user?.orders?.length) { container.innerHTML = '<p style="text-align:center;">No orders yet. Start shopping!</p>'; return; }
    container.innerHTML = [...user.orders].reverse().map((order, ri) => {
        const idx = user.orders.length - 1 - ri;
        return `
      <div class="order-card">
        <p><strong>📅 ${order.date}</strong> · Total: $${order.total.toFixed(2)}</p>
        <p>🚚 Delivery: ${order.deliveryDate}</p>
        ${order.giftMessage ? `<p>🎁 Gift msg: ${order.giftMessage}</p>` : ''}
        <p>📍 ${order.address}</p>
        <p>Status: <strong id="status-${idx}">${order.status}</strong>
          <button class="btn small" style="margin-left:0.5rem;" onclick="updateOrderStatus(${idx})">🔄 update</button>
          <button class="btn small secondary" onclick="reorder(${idx})">Reorder</button>
        </p>
        ${order.items.map(item => `<div style="display:flex;justify-content:space-between;padding:0.3rem 0;border-bottom:1px solid #ffe2ec;"><span>${item.name} x${item.quantity}</span><span>$${(item.price * item.quantity).toFixed(2)}</span></div>`).join('')}
        <div style="background:#eee;height:40px;margin-top:10px;display:flex;align-items:center;justify-content:center;border-radius:10px;font-size:0.9rem;">🗺️ Live tracking (simulated)</div>
      </div>`;
    }).join('');
}

function updateOrderStatus(idx) {
    const user = getCurrentUser();
    if (!user?.orders) return;
    const cur = user.orders[idx].status;
    const next = ORDER_STATUSES[(ORDER_STATUSES.indexOf(cur) + 1) % ORDER_STATUSES.length];
    user.orders[idx].status = next;
    updateUser(user);
    renderOrders();
    addNotification('Order #' + (idx + 1) + ' → ' + next);
}

function reorder(idx) {
    const user = getCurrentUser();
    if (!user) return;
    const order = user.orders[idx];
    const cart = getCart();
    order.items.forEach(item => {
        const existing = cart.find(c => c.id === item.id && !c.customizations);
        if (existing) existing.quantity += item.quantity;
        else cart.push({ _key: item.id + '_null', id: item.id, name: item.name, price: item.price, quantity: item.quantity, emoji: cakes.find(c => c.id === item.id)?.emoji || '🍰', customizations: null, note: '' });
    });
    saveCart(cart);
    showSection('cart');
    addNotification('Items from order #' + (idx + 1) + ' re-added to cart!');
}

// ========================================
//  ADDRESSES
// ========================================

function renderAddresses() {
    const user = getCurrentUser();
    const container = document.getElementById('addressList');
    if (!container) return;
    if (!user?.addresses?.length) { container.innerHTML = '<p style="text-align:center;">No addresses saved.</p>'; return; }
    container.innerHTML = user.addresses.map((addr, idx) => `
    <div class="address-card">
      <p><strong>${addr.name}</strong> ${addr.default ? '<span style="color:#ff8aad;">(default)</span>' : ''}</p>
      <p>${addr.line1}, ${addr.city} ${addr.zip}</p>
      <div style="display:flex;gap:0.5rem;margin-top:0.5rem;">
        ${!addr.default ? `<button class="btn small" onclick="setDefaultAddress(${idx})">set default</button>` : ''}
        <button class="btn small secondary" onclick="deleteAddress(${idx})">delete</button>
      </div>
    </div>
  `).join('');
}

function addAddress() {
    const name = prompt('Address label (e.g. Home, Work):');
    if (!name) return;
    const line1 = prompt('Street address:');
    const city = prompt('City:');
    const zip = prompt('ZIP / Postal code:');
    const user = getCurrentUser();
    if (!user) return;
    if (!user.addresses) user.addresses = [];
    user.addresses.push({ name, line1, city, zip, default: user.addresses.length === 0 });
    updateUser(user);
    renderAddresses();
}

function setDefaultAddress(idx) {
    const user = getCurrentUser();
    if (!user) return;
    user.addresses.forEach((a, i) => a.default = (i === idx));
    updateUser(user);
    renderAddresses();
}

function deleteAddress(idx) {
    const user = getCurrentUser();
    if (!user) return;
    user.addresses.splice(idx, 1);
    if (user.addresses.length) user.addresses[0].default = true;
    updateUser(user);
    renderAddresses();
}

// ========================================
//  GIFT CARDS
// ========================================

function buyGiftCard() {
    const user = getCurrentUser();
    if (!user) { showSection('login'); return; }
    const amount = parseFloat(document.getElementById('giftCardAmount').value);
    const recipient = document.getElementById('giftCardRecipient').value.trim();
    if (!amount || amount <= 0 || !recipient) return alert('Enter a valid amount and recipient email.');
    if ((user.balance || 0) < amount) return alert('Insufficient wallet balance.');
    user.balance -= amount;
    const code = 'GIFT' + Math.random().toString(36).substring(2, 10).toUpperCase();
    if (!user.giftCards) user.giftCards = [];
    user.giftCards.push({ code, amount, used: false, recipient });
    addTransaction(user, 'gift card', -amount);
    updateUser(user);
    addNotification('Gift card created: ' + code);
    alert('Gift card purchased!\n\nCode: ' + code + '\nAmount: $' + amount + '\nRecipient: ' + recipient);
    displayBalance();
    renderGiftCards();
}

function renderGiftCards() {
    const user = getCurrentUser();
    const container = document.getElementById('giftCardList');
    if (!container) return;
    if (!user?.giftCards?.length) { container.innerHTML = '<p style="text-align:center;">No gift cards yet.</p>'; return; }
    container.innerHTML = user.giftCards.map(gc => `
    <div class="order-card">
      <p>🎁 Code: <strong>${gc.code}</strong> · $${gc.amount} · <span style="color:${gc.used ? '#aaa' : '#4caf50'}">${gc.used ? 'Used' : 'Available'}</span></p>
    </div>
  `).join('');
}

// ========================================
//  CUSTOMIZATION
// ========================================

function customizeCake() {
    document.getElementById('modalBody').innerHTML = `
    <h2>🎨 Customize Your Cake</h2>
    <canvas id="cakePreview" width="200" height="150" style="border:2px solid #ffccda;border-radius:20px;margin:1rem auto;display:block;background:#fff8fa;"></canvas>
    <label>Base cake:</label>
    <select id="customCakeBase" style="margin-bottom:0.5rem;" onchange="drawCakePreview()">
      ${cakes.map(c => `<option value="${c.id}">${c.emoji} ${c.name}</option>`).join('')}
    </select>
    <label>Layers (1–5):</label>
    <input type="number" id="customLayers" min="1" max="5" value="1" onchange="drawCakePreview()" style="margin-bottom:0.5rem;">
    <label>Filling (+$2):</label>
    <select id="customFilling" onchange="drawCakePreview()" style="margin-bottom:0.5rem;">
      <option value="none">None</option>
      <option value="chocolate">Chocolate</option>
      <option value="vanilla">Vanilla</option>
      <option value="fruit">Fruit</option>
    </select>
    <label>Dietary:</label>
    <select id="customDiet" onchange="drawCakePreview()" style="margin-bottom:1rem;">
      <option value="regular">Regular</option>
      <option value="vegan">Vegan (+$3)</option>
      <option value="gluten-free">Gluten-free (+$2)</option>
    </select>
    <button class="btn" onclick="addCustomToCart()">🛒 add to cart</button>
  `;
    document.getElementById('modal').classList.add('active');
    drawCakePreview();
}

function drawCakePreview() {
    const canvas = document.getElementById('cakePreview');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 200, 150);
    const layers = parseInt(document.getElementById('customLayers')?.value) || 1;
    const filling = document.getElementById('customFilling')?.value || 'none';
    const fillColors = { none: '#f4a460', chocolate: '#5c3317', vanilla: '#fef9e7', fruit: '#e74c3c' };
    ctx.fillStyle = '#d2691e';
    for (let i = 0; i < layers; i++) {
        const y = 140 - i * 22;
        ctx.fillStyle = i % 2 === 0 ? '#d2691e' : '#c0392b';
        ctx.fillRect(40, y - 18, 120, 18);
        if (filling !== 'none') {
            ctx.fillStyle = fillColors[filling];
            ctx.fillRect(40, y - 5, 120, 4);
        }
    }
    ctx.fillStyle = '#f9f3f5';
    ctx.fillRect(40, 140 - layers * 22, 120, 5);
}

function addCustomToCart() {
    const id = parseInt(document.getElementById('customCakeBase').value);
    const customizations = {
        layers: parseInt(document.getElementById('customLayers').value),
        filling: document.getElementById('customFilling').value,
        diet: document.getElementById('customDiet').value
    };
    addToCart(id, customizations);
    closeModal();
}

function randomCake() {
    const cake = cakes[Math.floor(Math.random() * cakes.length)];
    addToCart(cake.id);
    addNotification('🎲 Surprise! ' + cake.emoji + ' ' + cake.name + ' added!');
}

function showTipOfDay() {
    const tips = [
        'Use room-temperature ingredients for better texture.',
        'Sift flour to avoid lumps in your batter.',
        'Don\'t overmix — it toughens the crumb.',
        'Let cakes cool completely before frosting.',
        'A tablespoon of oil keeps cakes moist.',
        'Add sour cream for extra richness.',
        'Chill your bowl before whipping cream.',
        'Use a toothpick to check doneness — should come out clean.'
    ];
    alert('💡 Tip of the Day:\n\n' + tips[Math.floor(Math.random() * tips.length)]);
}

// ========================================
//  CAKE QUIZ
// ========================================

function startCakeQuiz() {
    document.getElementById('modalBody').innerHTML = `
    <h2>🎂 Find Your Perfect Cake!</h2>
    <p style="margin:1rem 0;">What's your favourite flavour profile?</p>
    <div style="display:flex;flex-direction:column;gap:0.7rem;">
      <button class="btn" onclick="quizAnswer('chocolate')">🍫 Rich & Chocolatey</button>
      <button class="btn" onclick="quizAnswer('fruit')">🍓 Fresh & Fruity</button>
      <button class="btn" onclick="quizAnswer('classic')">🍰 Classic & Comforting</button>
      <button class="btn secondary" onclick="quizAnswer('healthy')">🥗 Light & Healthy</button>
    </div>`;
    document.getElementById('modal').classList.add('active');
}

function quizAnswer(flavor) {
    const recs = { chocolate: [1, 7, 11], fruit: [2, 6, 10], classic: [3, 4, 8], healthy: [5, 12] };
    const names = cakes.filter(c => (recs[flavor] || []).includes(c.id)).map(c => c.emoji + ' ' + c.name).join('\n');
    document.getElementById('modalBody').innerHTML = `
    <h2>🎉 Your Recommendations</h2>
    <p>Based on your taste, try:</p>
    <pre style="font-size:1.1rem;line-height:2;">${names}</pre>
    <button class="btn" onclick="closeModal()">Let's shop!</button>`;
}

// ========================================
//  RECIPES & ARTICLES
// ========================================

async function loadRecipes() {
    const container = document.getElementById('recipeList');
    if (!container) return;
    container.innerHTML = '<p style="text-align:center;">Loading recipes…</p>';
    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 4000);
        const res = await fetch('https://api.sampleapis.com/recipes/cakes', { signal: controller.signal });
        clearTimeout(timeout);
        if (!res.ok) throw new Error('API error ' + res.status);
        const data = await res.json();
        container.innerHTML = data.slice(0, 9).map(r => `
      <div class="recipe-card" onclick="showRecipeDetail(${JSON.stringify(r).replace(/"/g, '&quot;')})">
        <h3>🍰 ${r.name}</h3>
        <p>${(r.description || 'A delightful recipe.').slice(0, 80)}…</p>
        <span class="btn small" style="margin-top:0.5rem;">view recipe</span>
      </div>`).join('');
    } catch {
        // FIX: use fallback data if API fails
        container.innerHTML = fallbackRecipes.map(r => `
      <div class="recipe-card" onclick="showRecipeDetail(${JSON.stringify(r).replace(/"/g, '&quot;')})">
        <h3>🍰 ${r.name}</h3>
        <p>${r.description}</p>
        <span class="btn small" style="margin-top:0.5rem;">view recipe</span>
      </div>`).join('');
    }
}

function loadArticles() {
    const container = document.getElementById('articleList');
    if (!container) return;
    container.innerHTML = articles.map(a => `
    <div class="article-card" onclick="showArticleDetail(${JSON.stringify(a).replace(/"/g, '&quot;')})">
      <h3>📖 ${a.title}</h3>
      <p>${a.body.slice(0, 80)}…</p>
      <span class="btn small secondary" style="margin-top:0.5rem;">read more</span>
    </div>`).join('');
}

function showRecipeDetail(recipe) {
    const name = recipe.name || 'Recipe';
    document.getElementById('modalBody').innerHTML = `
    <h2>🍰 ${name}</h2>
    <p>${recipe.description || 'No description available.'}</p>
    <p><strong>Ingredients:</strong><br>${Array.isArray(recipe.ingredients) ? recipe.ingredients.join(', ') : 'See below'}</p>
    <div style="margin-top:1rem;display:flex;gap:0.5rem;flex-wrap:wrap;">
      <button class="btn small" onclick="saveRecipe('${name.replace(/'/g, "\\'")}')">⭐ Save</button>
      <button class="btn small secondary" onclick="startTimer(30)">⏱ 30-min timer</button>
      <button class="btn small secondary" onclick="window.print()">🖨 Print</button>
    </div>`;
    document.getElementById('modal').classList.add('active');
}

function showArticleDetail(article) {
    document.getElementById('modalBody').innerHTML = `<h2>${article.title}</h2><p style="margin-top:1rem;line-height:1.8;">${article.body}</p>`;
    document.getElementById('modal').classList.add('active');
}

function saveRecipe(name) {
    const user = getCurrentUser();
    if (!user) return alert('Log in to save recipes.');
    if (!user.savedRecipes) user.savedRecipes = [];
    if (!user.savedRecipes.includes(name)) { user.savedRecipes.push(name); updateUser(user); }
    addNotification('Recipe saved: ' + name);
}

function showRecipeBox() {
    const user = getCurrentUser();
    const saved = user?.savedRecipes || [];
    alert('📖 My Recipe Box:\n\n' + (saved.length ? saved.join('\n') : 'No saved recipes yet.'));
}

function startTimer(minutes) {
    alert('⏱ Timer started for ' + minutes + ' minutes!\n(Use your phone timer for accuracy)');
}

function updateRecipeOfWeek() {
    const div = document.getElementById('recipeOfWeek');
    if (!div) return;
    const cake = cakes[new Date().getDay() % cakes.length];
    div.innerHTML = `<p>🍰 Cake of the Week: <strong>${cake.emoji} ${cake.name}</strong> <button class="btn small" onclick="showNutrition(${cake.id})">details</button></p>`;
}

// ========================================
//  COMPARE
// ========================================

function populateCompareSelects() {
    const opts = '<option value="">— Select cake —</option>' + cakes.map(c => `<option value="${c.id}">${c.emoji} ${c.name}</option>`).join('');
    ['compare1', 'compare2'].forEach(id => { const el = document.getElementById(id); if (el) el.innerHTML = opts; });
}

function compareCakes() {
    const id1 = parseInt(document.getElementById('compare1').value);
    const id2 = parseInt(document.getElementById('compare2').value);
    if (!id1 || !id2) return alert('Select two different cakes.');
    if (id1 === id2) return alert('Please select two different cakes.');
    const c1 = cakes.find(c => c.id === id1);
    const c2 = cakes.find(c => c.id === id2);
    const win = c1.price < c2.price ? c1 : c2;
    document.getElementById('compareResult').innerHTML = [c1, c2].map(c => `
    <div class="compare-card" style="${c === win ? 'border:2px solid #ff8aad;' : ''}" >
      <div style="font-size:3rem;">${c.emoji}</div>
      <h3>${c.name} ${c === win ? '<span style="color:#ff8aad;">⭐ Best value</span>' : ''}</h3>
      <p>💰 Price: <strong>$${c.price}</strong></p>
      <p>⭐ Rating: ${c.rating} (${c.reviewCount} reviews)</p>
      <p>🔥 Calories: ${c.nutrition.calories} kcal</p>
      <p>🧈 Fat: ${c.nutrition.fat}g · 🍬 Sugar: ${c.nutrition.sugar}g</p>
      <p>🌱 Vegan: ${c.vegan ? 'Yes' : 'No'} · 🌾 Gluten-free: ${c.glutenFree ? 'Yes' : 'No'}</p>
      <p>⚠️ Allergens: ${c.allergens.join(', ') || 'None'}</p>
      <button class="btn small" style="margin-top:0.7rem;" onclick="addToCart(${c.id})">Add to cart</button>
    </div>`).join('');
}

// ========================================
//  ACHIEVEMENTS
// ========================================

const ALL_BADGES = [
    { id: 'first_order', name: 'First Order', icon: '🏅', desc: 'Placed your first order' },
    { id: 'cake_master', name: 'Cake Master', icon: '🏆', desc: '5 orders placed' },
    { id: 'reviewer', name: 'Recipe Reviewer', icon: '⭐', desc: 'Saved a recipe' },
    { id: 'wallet_pro', name: 'Wallet Pro', icon: '💰', desc: 'Added funds to wallet' }
];

function renderBadges() {
    const user = getCurrentUser();
    const earned = user?.achievements || [];
    document.getElementById('badgeList').innerHTML = ALL_BADGES.map(b => `
    <div style="text-align:center;padding:1rem;border-radius:20px;border:2px solid ${earned.includes(b.id) ? '#ff8aad' : '#ddd'};min-width:120px;">
      <div style="font-size:2.5rem;${earned.includes(b.id) ? '' : 'filter:grayscale(1);opacity:0.4;'}">${b.icon}</div>
      <p style="font-weight:600;font-size:0.9rem;margin-top:0.3rem;">${b.name}</p>
      <p style="font-size:0.75rem;opacity:0.7;">${earned.includes(b.id) ? b.desc : '🔒 Locked'}</p>
    </div>`).join('');
}

// ========================================
//  GALLERY
// ========================================

function renderGallery() {
    const container = document.getElementById('galleryGrid');
    if (!container) return;
    if (!galleryImages.length) { container.innerHTML = '<p style="text-align:center;grid-column:1/-1;">No photos yet. Share the first one!</p>'; return; }
    container.innerHTML = galleryImages.map((img, idx) => `
    <div class="gallery-card">
      <img src="${img.url}" alt="${img.caption}" onerror="this.src='https://via.placeholder.com/200x160?text=Image+not+found'">
      <p style="margin-top:0.5rem;font-size:0.9rem;">${img.caption || ''}</p>
      <button class="btn small secondary" style="margin-top:0.3rem;" onclick="deleteGalleryImage(${idx})">🗑️</button>
    </div>`).join('');
}

function addGalleryImage() {
    const url = document.getElementById('galleryUrl').value.trim();
    const caption = document.getElementById('galleryCaption').value.trim();
    if (!url) return alert('Please enter an image URL.');
    galleryImages.unshift({ url, caption });
    try { localStorage.setItem('sb_gallery', JSON.stringify(galleryImages)); } catch { }
    document.getElementById('galleryUrl').value = '';
    document.getElementById('galleryCaption').value = '';
    renderGallery();
}

function deleteGalleryImage(idx) {
    galleryImages.splice(idx, 1);
    try { localStorage.setItem('sb_gallery', JSON.stringify(galleryImages)); } catch { }
    renderGallery();
}

// ========================================
//  TRIVIA
// ========================================

const triviaQuestions = [
    { q: 'What is the main leavening agent in a traditional Victoria sponge?', a: 'baking powder', hint: 'It\'s not yeast!' },
    { q: 'Which cake is traditionally served at Mardi Gras?', a: 'king cake', hint: 'It has a hidden baby inside.' },
    { q: 'What gave traditional red velvet its red colour?', a: 'beetroot', hint: 'A vegetable!' },
    { q: 'Which Italian dessert consists of coffee-soaked sponge fingers and mascarpone?', a: 'tiramisu', hint: 'Means "pick me up" in Italian.' },
    { q: 'In which country did the Black Forest Gateau originate?', a: 'germany', hint: 'Think of the Black Forest region.' },
    { q: 'What type of flour gives chiffon cakes their light texture?', a: 'cake flour', hint: 'Lower protein content.' }
];

function loadTrivia() {
    const container = document.getElementById('triviaContainer');
    if (!container) return;
    const q = triviaQuestions[Math.floor(Math.random() * triviaQuestions.length)];
    container.innerHTML = `
    <h3>🎯 Trivia Question</h3>
    <p style="font-size:1.1rem;margin:1rem 0;">${q.q}</p>
    <p style="font-size:0.85rem;opacity:0.6;margin-bottom:1rem;">Hint: ${q.hint}</p>
    <input type="text" id="triviaAnswer" placeholder="Your answer…" style="border-radius:40px;border:1px solid #ffccda;padding:0.7rem 1rem;width:100%;margin-bottom:0.7rem;">
    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
      <button class="btn" onclick="checkTrivia('${q.a}')">Submit</button>
      <button class="btn secondary" onclick="loadTrivia()">New question</button>
    </div>`;
}

function checkTrivia(correct) {
    const answer = (document.getElementById('triviaAnswer')?.value || '').trim().toLowerCase();
    if (answer === correct.toLowerCase()) {
        const user = getCurrentUser();
        if (user) { user.points = (user.points || 0) + 10; updateUser(user); displayBalance(); }
        addNotification('🎉 Trivia correct! +10 points');
        alert('✅ Correct! +10 points awarded!');
    } else {
        alert('❌ Wrong! The answer was: ' + correct);
    }
    loadTrivia();
}

// ========================================
//  DAILY DEAL
// ========================================

function updateDailyDeal() {
    const el = document.getElementById('dailyDeal');
    if (!el) return;
    const cake = cakes[new Date().getDay() % cakes.length];
    el.innerHTML = `🔥 <strong>Daily Deal:</strong> ${cake.emoji} ${cake.name} — 20% off today!
    <button class="btn small" style="margin-left:0.5rem;" onclick="addToCart(${cake.id})">Grab it</button>`;
}

// ========================================
//  ADMIN PANEL
// ========================================

function loadAdminPanel() {
    const users = getUsers();
    const container = document.getElementById('adminUserList');
    const stats = document.getElementById('adminStats');
    if (!container) return;
    if (!users.length) { container.innerHTML = '<p>No registered users.</p>'; return; }
    let table = '<table class="admin-table"><tr><th>Name</th><th>Email</th><th>Balance</th><th>Points</th><th>Orders</th><th>Tier</th></tr>';
    users.forEach(u => {
        table += `<tr><td>${u.name}</td><td>${u.email}</td><td>$${(u.balance || 0).toFixed(2)}</td><td>${u.points || 0}</td><td>${(u.orders || []).length}</td><td>${getUserTier(u)}</td></tr>`;
    });
    table += '</table>';
    container.innerHTML = table;
    const totalOrders = users.reduce((s, u) => s + (u.orders || []).length, 0);
    const totalRev = users.reduce((s, u) => s + (u.orders || []).reduce((ss, o) => ss + (o.total || 0), 0), 0);
    if (stats) stats.innerHTML = `Users: <strong>${users.length}</strong> · Total orders: <strong>${totalOrders}</strong> · Total revenue: <strong>$${totalRev.toFixed(2)}</strong>`;
}

// ════════════════════════════════════════
//  FOOTER — Date & Time (Moment.js)
// ════════════════════════════════════════

let _footerTimer = null;

function footerTick() {
    if (typeof moment === 'undefined') return;
    const now = moment();
    const clockEl = document.getElementById('footerClock');
    const dateEl = document.getElementById('footerDate');
    const tzEl = document.getElementById('footerTZName');
    if (clockEl) clockEl.textContent = now.format('hh:mm:ss A');
    if (dateEl) dateEl.textContent = now.format('dddd, MMMM D YYYY');
    if (tzEl) tzEl.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone + ' · UTC' + now.format('Z');
}

function initFooter() {
    function tryStart() {
        if (typeof moment === 'undefined') { setTimeout(tryStart, 80); return; }
        footerTick();
        if (_footerTimer) clearInterval(_footerTimer);
        _footerTimer = setInterval(footerTick, 1000);
    }
    tryStart();
}

function startClock() { /* handled by Moment.js initFooter */ }
function fetchLocation() { /* location removed */ }

function toggleTheme() {
    const body = document.body;
    const isDark = body.classList.contains('dark');
    body.classList.toggle('dark', !isDark);
    body.classList.toggle('light', isDark);
    try { localStorage.setItem('theme', isDark ? 'light' : 'dark'); } catch { }
}

function changeFontSize(size) {
    document.body.classList.remove('font-small', 'font-medium', 'font-large');
    document.body.classList.add('font-' + size);
}

// ========================================
//  MODAL
// ========================================

function closeModal() { document.getElementById('modal').classList.remove('active'); }
document.getElementById('modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });

// ========================================
//  INIT
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Theme
    let savedTheme = 'light';
    try { savedTheme = localStorage.getItem('theme') || 'light'; } catch { }
    document.body.classList.add(savedTheme);

    createFloatingElements();
    renderHomeCakes();
    updateUI();
    setActiveNav('home');
    displayBalance();
    updateDailyDeal();
    checkBirthday();
    updatePriceLabel();
    initFooter();

    // Set default delivery date to tomorrow

    const dateInput = document.getElementById('deliveryDate');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.value = tomorrow.toISOString().split('T')[0];
    }

    addNotification('Welcome to Sweet Bites! 🍰');

    // Close offers modal on backdrop click

    document.getElementById('offersModal')?.addEventListener('click', e => {
        if (e.target.id === 'offersModal') closeOffers();
    });
});