(function () {
    const icon = document.getElementById('chatbot-icon');
    const modal = document.getElementById('chatbot-modal');
    const closeBtn = document.getElementById('close-chat');
    const msgDiv = document.getElementById('chat-messages');
    const inputEl = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-chat');

    // ── Cake knowledge base ──────────────────────────────────

    const KB = {
        cakes: [
            { name: 'Chocolate Fudge', price: 20, emoji: '🍫', category: 'chocolate', vegan: false, gf: false, cal: 350, allergens: ['dairy', 'gluten'], desc: 'Rich, dense, deeply chocolatey with a fudgy ganache center. Our bestseller!' },
            { name: 'Strawberry Delight', price: 18, emoji: '🍓', category: 'fruit', vegan: false, gf: true, cal: 280, allergens: ['dairy'], desc: 'Light sponge layered with fresh strawberry jam and whipped cream. Gluten-free!' },
            { name: 'Vanilla Cream', price: 15, emoji: '🍦', category: 'classic', vegan: false, gf: false, cal: 320, allergens: ['dairy', 'gluten'], desc: 'Classic vanilla sponge with silky buttercream. Timeless and elegant.' },
            { name: 'Red Velvet', price: 22, emoji: '❤️', category: 'classic', vegan: false, gf: false, cal: 400, allergens: ['dairy', 'gluten'], desc: 'Velvety crimson cake with tangy cream cheese frosting. Perfect for celebrations!' },
            { name: 'Carrot Walnut', price: 19, emoji: '🥕', category: 'healthy', vegan: false, gf: false, cal: 300, allergens: ['nuts', 'gluten'], desc: 'Moist spiced carrot cake with walnuts and cream cheese frosting.' },
            { name: 'Lemon Drizzle', price: 17, emoji: '🍋', category: 'fruit', vegan: false, gf: false, cal: 260, allergens: ['gluten'], desc: 'Zesty, bright lemon sponge with a crunchy sugar glaze. Wonderfully refreshing!' },
            { name: 'Black Forest', price: 24, emoji: '🍒', category: 'chocolate', vegan: false, gf: false, cal: 420, allergens: ['dairy', 'gluten'], desc: 'German classic with moist chocolate layers, cherries, and whipped cream.' },
            { name: 'Cheesecake', price: 21, emoji: '🧀', category: 'classic', vegan: false, gf: false, cal: 450, allergens: ['dairy', 'gluten'], desc: 'Creamy New York–style cheesecake on a buttery biscuit base.' },
            { name: 'Funfetti', price: 23, emoji: '🎉', category: 'classic', vegan: false, gf: false, cal: 380, allergens: ['dairy', 'gluten'], desc: 'Rainbow sprinkle sponge with fluffy vanilla frosting. Guaranteed to make you smile!' },
            { name: 'Coconut Cream', price: 20, emoji: '🥥', category: 'fruit', vegan: false, gf: true, cal: 340, allergens: ['dairy'], desc: 'Tropical coconut sponge with coconut cream frosting. Gluten-free!' },
            { name: 'Mocha', price: 22, emoji: '☕', category: 'chocolate', vegan: false, gf: false, cal: 360, allergens: ['dairy', 'gluten'], desc: 'Coffee and chocolate perfectly married in a light espresso-soaked sponge.' },
            { name: 'Vegan Berry', price: 25, emoji: '🫐', category: 'healthy', vegan: true, gf: true, cal: 220, allergens: [], desc: '100% plant-based blueberry cake. Vegan AND gluten-free — light and guilt-free!' }
        ],

        promos: { 'SPRING15': '15% off', 'CAKE10': '10% off' },

        bakingTips: [
            'Use room-temperature butter and eggs — they emulsify much better than cold.',
            'Sift your flour to remove lumps and add air for a lighter crumb.',
            'Avoid overmixing after adding flour — it develops gluten and toughens the cake.',
            'Always preheat your oven and use an oven thermometer; home ovens are often off by 20°C!',
            'Let your cakes cool completely before frosting — warm cake melts buttercream.',
            'Add a tablespoon of sour cream or yogurt to the batter for extra moisture.',
            'Line your tin with parchment paper, not just greasing — it guarantees clean release.',
            'Tap your filled cake tin on the counter a few times to release air bubbles.',
            'For even layers, use a kitchen scale to divide batter equally between tins.',
            'A simple syrup brushed on warm sponge layers keeps them moist for days.',
            'Chill your frosted cake for 20 min before serving — the slices will be much cleaner.',
            'Brown butter (beurre noisette) instead of plain melted butter adds a nutty depth to any cake.'
        ],

        frostings: {
            chocolate: 'Chocolate ganache or dark chocolate buttercream.',
            fruit: 'Cream cheese frosting or fresh whipped cream.',
            classic: 'Swiss meringue buttercream or American-style vanilla buttercream.',
            healthy: 'Light coconut cream frosting or Greek yogurt glaze.',
            general: 'American buttercream is easiest for beginners. Swiss meringue is silkier. Cream cheese is tangy and pairs with spiced cakes.'
        },

        substitutions: [
            'No cake flour? Use 1 cup all-purpose flour minus 2 tbsp, plus 2 tbsp cornstarch.',
            'No buttermilk? Mix 1 cup milk with 1 tbsp vinegar or lemon juice. Let sit 5 min.',
            'No eggs? Use ¼ cup unsweetened applesauce, a flax egg (1 tbsp ground flax + 3 tbsp water), or ¼ cup yogurt per egg.',
            'No baking powder? Use ¼ tsp baking soda + ½ tsp cream of tartar per tsp of baking powder.',
            'Vegan butter works 1:1 for regular butter in most cake recipes.',
            'Coconut sugar can replace regular sugar 1:1 with a slightly caramel flavour.'
        ]
    };

    // ── Rule engine ────────────────────────────────────────────

    function getBotReply(raw) {
        const q = raw.toLowerCase().trim();

        // ── Greetings ──

        if (/^(hi|hello|hey|good morning|good afternoon|good evening|howdy|hola|sup|yo)\b/.test(q)) {
            return `Hello there! 👋 Welcome to Sweet Bites! I'm your cake assistant. You can ask me about:\n🎂 Our cakes & prices\n🌿 Vegan & gluten-free options\n💡 Baking tips\n🎁 Promo codes\n🚚 Delivery\n\nWhat can I help you with?`;
        }

        // ── Farewells ──

        if (/\b(bye|goodbye|thanks|thank you|cheers|see you|ciao)\b/.test(q)) {
            return `Thanks for chatting! 🍰 Hope to see your order soon. Enjoy your Sweet Bites experience! 😊`;
        }

        // ── Promo / discount codes ──

        if (/\b(promo|discount|code|coupon|offer|deal|sale|off)\b/.test(q)) {
            return `🎉 Current promo codes:\n\n• SPRING15 → 15% off your entire order\n• CAKE10 → 10% off your entire order\n\nEnter the code in the Cart section before checkout. Also check the Daily Deal on the home page for today's special! 🔥`;
        }

        // ── Specific promo codes typed ──

        if (q.includes('spring15')) return `✅ SPRING15 gives you 15% off your entire order! Enter it in the Cart → promo code field before checkout.`;
        if (q.includes('cake10')) return `✅ CAKE10 gives you 10% off your entire order! Enter it in the Cart → promo code field before checkout.`;

        // ── Vegan options ──

        if (/\b(vegan|plant.based|dairy.free|egg.free|animal.free)\b/.test(q)) {
            return `🌿 Our vegan option is the **Vegan Berry** 🫐 at $25.\n\nIt's 100% plant-based AND gluten-free — made with blueberries, almond flour, and coconut cream. Only 220 calories per slice!\n\nWant to add it to your cart? Head to the Home page and click "🛒 add"!`;
        }

        // ── Gluten-free ──

        if (/\b(gluten.free|gluten free|celiac|coeliac|no gluten)\b/.test(q)) {
            const gfCakes = KB.cakes.filter(c => c.gf);
            return `🌾 Gluten-free cakes available:\n\n${gfCakes.map(c => `• ${c.emoji} ${c.name} — $${c.price}\n  ${c.desc}`).join('\n\n')}\n\nAll other cakes contain gluten. Let me know if you need allergen details for any specific cake!`;
        }

        // ── Allergens ──

        if (/\b(allergen|allerg|nut|dairy|milk|egg|gluten|wheat|contains)\b/.test(q)) {
            const nutCakes = KB.cakes.filter(c => c.allergens.includes('nuts'));
            return `⚠️ Allergen overview:\n\n🥛 Dairy-free: Vegan Berry 🫐\n🌾 Gluten-free: Strawberry Delight 🍓, Coconut Cream 🥥, Vegan Berry 🫐\n🥜 Contains nuts: ${nutCakes.map(c => c.name).join(', ')}\n\nFor a full allergen list, click ℹ️ info on any cake card. Always let us know about severe allergies when ordering!`;
        }

        // ── Cheapest / most affordable ──

        if (/\b(cheap|cheapest|affordable|budget|lowest price|least expensive)\b/.test(q)) {
            const sorted = [...KB.cakes].sort((a, b) => a.price - b.price).slice(0, 3);
            return `💰 Our most affordable cakes:\n\n${sorted.map((c, i) => `${i + 1}. ${c.emoji} ${c.name} — $${c.price}`).join('\n')}\n\nAll are freshly baked daily! The Vanilla Cream at $15 is perfect if you're looking for a classic treat on a budget. 😊`;
        }

        // ── Most expensive / premium ──

        if (/\b(expensive|premium|best|top|luxury|priciest)\b/.test(q)) {
            const sorted = [...KB.cakes].sort((a, b) => b.price - a.price).slice(0, 3);
            return `🏆 Our premium cakes:\n\n${sorted.map((c, i) => `${i + 1}. ${c.emoji} ${c.name} — $${c.price}\n  ${c.desc}`).join('\n\n')}\n\nThese are truly special! The Black Forest and Vegan Berry are our most popular premium choices.`;
        }

        // ── Specific cake name lookup ──

        const matchedCake = KB.cakes.find(c => q.includes(c.name.toLowerCase()));
        if (matchedCake) {
            const c = matchedCake;
            return `${c.emoji} **${c.name}** — $${c.price}\n\n${c.desc}\n\n📊 Nutrition: ${c.cal} kcal per slice\n🌿 Vegan: ${c.vegan ? 'Yes ✅' : 'No'} | Gluten-free: ${c.gf ? 'Yes ✅' : 'No'}\n⚠️ Allergens: ${c.allergens.length ? c.allergens.join(', ') : 'None'}\n\nYou can add it to your cart from the 🏠 Home page!`;
        }

        // ── Chocolate cakes ──

        if (/\b(chocolate|choco|cocoa|dark chocolate|fudge)\b/.test(q)) {
            const choc = KB.cakes.filter(c => c.category === 'chocolate');
            return `🍫 Chocolate lovers, rejoice! Our chocolate cakes:\n\n${choc.map(c => `• ${c.emoji} ${c.name} — $${c.price}\n  ${c.desc}`).join('\n\n')}\n\nPersonally, the Black Forest is a showstopper for special occasions! 🍒`;
        }

        // ── Fruit cakes ──

        if (/\b(fruit|fruity|berry|lemon|strawberry|coconut|tropical)\b/.test(q)) {
            const fruit = KB.cakes.filter(c => c.category === 'fruit');
            return `🍓 Fresh & fruity cakes:\n\n${fruit.map(c => `• ${c.emoji} ${c.name} — $${c.price}\n  ${c.desc}`).join('\n\n')}\n\nThe Lemon Drizzle is our lightest option at only 260 calories!`;
        }

        // ── Healthy / low calorie ──

        if (/\b(healthy|health|low cal|low.calorie|light|diet|fitness|weight)\b/.test(q)) {
            const healthy = KB.cakes.filter(c => c.category === 'healthy').sort((a, b) => a.cal - b.cal);
            return `💪 Our healthier choices:\n\n${healthy.map(c => `• ${c.emoji} ${c.name} — $${c.price} | ${c.cal} kcal\n  ${c.desc}`).join('\n\n')}\n\nThe Vegan Berry at 220 kcal is our lightest cake — and it's delicious! 🫐`;
        }

        // ── Birthday / celebration ──

        if (/\b(birthday|celebration|party|wedding|anniversary|special occasion|gift)\b/.test(q)) {
            return `🎂 Perfect cakes for celebrations:\n\n• ❤️ Red Velvet ($22) — dramatic and crowd-pleasing\n• 🎉 Funfetti ($23) — playful and fun for birthdays\n• 🍒 Black Forest ($24) — impressive showstopper\n• 🫐 Vegan Berry ($25) — great if guests have dietary needs\n\n💡 Tip: You can add a gift message at checkout! Head to the 🛒 Cart and fill in the "Gift message" field.`;
        }

        // ── All cakes / menu ──

        if (/\b(all cakes|menu|full menu|what do you have|what.s available|show me|list|options)\b/.test(q)) {
            return `🍰 Our full menu (${KB.cakes.length} cakes):\n\n${KB.cakes.map(c => `${c.emoji} ${c.name} — $${c.price}`).join('\n')}\n\nPrices range from $15–$25. Use SPRING15 for 15% off! Check the 🏠 Home page to filter by category, price, and diet.`;
        }

        // ── Price / cost ──

        if (/\b(price|cost|how much|pricing|expensive|charge)\b/.test(q)) {
            return `💰 Our cakes range from **$15 to $25**:\n\n• Budget picks: Vanilla Cream ($15), Lemon Drizzle ($17)\n• Mid-range: Strawberry Delight ($18), Carrot Walnut ($19)\n• Premium: Black Forest ($24), Vegan Berry ($25)\n\n🎁 Use promo code **SPRING15** for 15% off, or **CAKE10** for 10% off!`;
        }

        // ── Delivery ──

        if (/\b(deliver|delivery|shipping|arrive|when will|how long|dispatch)\b/.test(q)) {
            return `🚚 Delivery info:\n\n• Choose your preferred delivery date at checkout\n• We deliver fresh-baked cakes daily\n• Your address is saved in the 📇 Addresses section\n• Track your order status in the 🚚 Orders section\n\nOrder status updates: Pending → Baking → Out for Delivery → Delivered 🎉`;
        }

        // ── Wallet / payment ──

        if (/\b(wallet|pay|payment|balance|fund|money|add funds)\b/.test(q)) {
            return `👛 Payment & Wallet:\n\n• Add funds to your wallet from the 👛 Wallet page\n• Your wallet balance is used at checkout\n• Earn 1 loyalty point per $1 spent\n• Redeem 100 points for $5 off\n• Gift cards can be applied at checkout too\n\nNeed to top up? Go to 👛 Wallet → "💵 add $10"`;
        }

        // ── Loyalty points ──

        if (/\b(point|points|loyalty|reward|redeem|earn)\b/.test(q)) {
            return `⭐ Loyalty Points system:\n\n• Earn 1 point for every $1 spent\n• 100 points = $5 discount\n• Redeem points in the 🛒 Cart before checkout\n• Check your points balance in 👤 Profile or 👛 Wallet\n\nKeep ordering to unlock Gold tier status at $500 spent! 🏆`;
        }

        // ── How to order ──

        if (/\b(how to order|how do i order|order|buy|purchase|add to cart)\b/.test(q)) {
            return `🛒 How to order:\n\n1. Browse cakes on the 🏠 Home page\n2. Click "🛒 add" on any cake\n3. Go to 🛒 Cart\n4. Apply a promo code (try SPRING15!)\n5. Set delivery date & gift message\n6. Click "💳 checkout"\n\nTip: You can also use ✏️ Customize to build your own cake with custom layers and fillings! 🎨`;
        }

        // ── Customization ──

        if (/\b(custom|customiz|personaliz|design|own cake|special|layers?|filling)\b/.test(q)) {
            return `🎨 Custom Cakes!\n\nYes, you can customize any cake:\n\n• Choose your base cake\n• Add extra layers (+$5 each)\n• Choose a filling: Chocolate, Vanilla, or Fruit (+$2)\n• Switch to Vegan (+$3) or Gluten-free (+$2)\n\nClick ✏️ "Customize your cake" on the 🏠 Home page. A live preview canvas shows your cake as you build it! 🖼️`;
        }

        // ── Baking tips (general) ──

        if (/\b(tip|tips|advice|help baking|how to bake|baking|tricks)\b/.test(q)) {
            const tip = KB.bakingTips[Math.floor(Math.random() * KB.bakingTips.length)];
            const tip2 = KB.bakingTips[(Math.floor(Math.random() * KB.bakingTips.length) + 3) % KB.bakingTips.length];
            return `💡 Baking Tips:\n\n1. ${tip}\n\n2. ${tip2}\n\nWant more tips? Check out the 📖 Recipes section — it's full of articles on baking techniques!`;
        }

        // ── Frosting / icing ──

        if (/\b(frost|frosting|icing|butter cream|buttercream|ganache|glaze)\b/.test(q)) {
            return `🎂 Frosting guide:\n\n• **American buttercream** — easiest, very sweet, great for piping\n• **Swiss meringue** — silky, less sweet, professional finish\n• **Cream cheese** — tangy, perfect for Red Velvet & Carrot cake\n• **Ganache** — rich chocolate glaze, simply pour over the top\n• **Whipped cream** — light, use only if serving immediately\n\n💡 Tip: Chill your crumb coat for 15 min before the final layer for a smoother finish!`;
        }

        // ── Ingredient substitutions ──

        if (/\b(substitute|substitut|replacement|replace|instead of|without|no egg|no butter|no milk)\b/.test(q)) {
            const sub = KB.substitutions[Math.floor(Math.random() * KB.substitutions.length)];
            const sub2 = KB.substitutions[(Math.floor(Math.random() * KB.substitutions.length) + 2) % KB.substitutions.length];
            return `🔄 Ingredient Substitutions:\n\n• ${sub}\n\n• ${sub2}\n\nNeed a specific substitution? Ask me, e.g. "how to replace eggs" or "substitute for buttermilk"!`;
        }

        // ── Specific substitution queries ──

        if (/\b(replace|substitute|without|no)\b.*(egg|eggs)/.test(q)) return `🥚 Egg substitutes per egg:\n\n• ¼ cup unsweetened applesauce (best for moist cakes)\n• 1 flax egg = 1 tbsp ground flaxseed + 3 tbsp water (rest 5 min)\n• ¼ cup plain yogurt or silken tofu\n• 3 tbsp aquafaba (liquid from a can of chickpeas)\n• ½ mashed banana (adds flavour)`;
        if (/\b(replace|substitute|without|no)\b.*(butter)/.test(q)) return `🧈 Butter substitutes:\n\n• Coconut oil — 1:1 ratio, adds subtle coconut flavour\n• Vegan butter — 1:1 ratio, best for most recipes\n• Vegetable oil — use ¾ the amount of butter\n• Greek yogurt — works in dense cakes for richness\n• Mashed avocado — for chocolate cakes only`;
        if (/\b(replace|substitute|without|no)\b.*(milk|buttermilk)/.test(q)) return `🥛 Milk/buttermilk substitutes:\n\n• Oat milk, almond milk, or soy milk — 1:1 ratio\n• Buttermilk: mix 1 cup milk + 1 tbsp lemon juice/vinegar, rest 5 min\n• Coconut milk — richer, great for tropical or chocolate cakes\n• Sour cream thinned with a little water`;

        // ── Storage / shelf life ──

        if (/\b(store|storage|keep|shelf.life|last|how long|fridge|freeze)\b/.test(q)) {
            return `🧊 Cake Storage:\n\n• **Room temp**: Unfrosted cakes last 2–3 days covered\n• **Fridge**: Frosted cakes last 4–5 days. Cover loosely with cling wrap.\n• **Freezer**: Unfrosted sponge layers freeze well for up to 3 months — wrap tightly in cling film then foil.\n• **Tip**: Let refrigerated cake come to room temp 30 min before serving for best flavour!`;
        }

        // ── Reviews / ratings ──

        if (/\b(review|rating|best.rated|most popular|recommend|favourite|favorite)\b/.test(q)) {
            const topRated = [...KB.cakes].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 3);
            return `⭐ Top-rated cakes:\n\n${topRated.map((c, i) => `${i + 1}. ${c.emoji} ${c.name} — $${c.price}\n   "${c.desc}"`).join('\n\n')}\n\nThe Vegan Berry (4.8★) and Red Velvet (4.7★) are customer favourites!`;
        }

        // ── Compare cakes ──

        if (/\bcompar\b/.test(q)) {
            return `⚖️ Want to compare cakes side by side? Head to the ⚖️ Compare section in the navigation bar! You can pick any two cakes and see their price, calories, allergens, and ratings compared in one view.`;
        }

        // ── Gift cards ──

        if (/\b(gift card|gift voucher|voucher|give as gift|present)\b/.test(q)) {
            return `🎁 Gift Cards at Sweet Bites:\n\n• Buy any amount gift card from the 🎁 Gift Cards section\n• The code is sent to the recipient's email (simulated)\n• Recipient applies the code at checkout in the 🛒 Cart\n• Great for birthdays, thank-yous, or just because! 💝`;
        }

        // ── Account / login / signup ──

        if (/\b(account|sign up|signup|register|login|log in|sign in|password|forgot)\b/.test(q)) {
            return `👤 Account help:\n\n• **Sign up**: Click "🔑 Login" → "Create account"\n• **Login**: Use your email and password\n• **Forgot password**: We don't yet have password reset, but you can create a new account\n• **Referral bonus**: Share your referral code from 👤 Profile — both you and your friend get $5!\n• **Birthday bonus**: Add your birthday in 👤 Profile for a $5 surprise credit on your birthday 🎂`;
        }

        // ── Achievements / badges ──

        if (/\b(badge|achievement|unlock|reward|medal)\b/.test(q)) {
            return `🏅 Achievements to unlock:\n\n• 🏅 First Order — place your first order\n• 🏆 Cake Master — place 5 orders\n• ⭐ Recipe Reviewer — save a recipe\n• 💰 Wallet Pro — add funds to your wallet\n\nCheck your progress in the 🏅 Badges section!`;
        }

        // ── Recipes / baking ──

        if (/\b(recipe|recipes|how to make|bake|make a cake|ingredients)\b/.test(q)) {
            return `📖 Recipes section:\n\nHead to the 📖 Recipes page to find:\n• 9 detailed cake recipes with ingredients\n• 6 expert baking articles (tips, science, decoration)\n• A "Cake of the Week" feature\n• You can save recipes to your personal Recipe Box ⭐\n\nWant a quick baking tip right now? Just ask "give me a baking tip"!`;
        }

        // ── Calories / nutrition ──

        if (/\b(calorie|caloric|nutrition|fat|sugar|healthy option|low.cal)\b/.test(q)) {
            const low = [...KB.cakes].sort((a, b) => a.cal - b.cal).slice(0, 3);
            return `📊 Nutrition info:\n\nLowest calorie options:\n${low.map(c => `• ${c.emoji} ${c.name} — ${c.cal} kcal`).join('\n')}\n\nFor full nutrition details (fat, sugar, calories), click ℹ️ info on any cake card on the 🏠 Home page!`;
        }

        // ── Surprise / random ──

        if (/\b(surprise|random|pick for me|choose for me|don.t know|no idea|can.t decide)\b/.test(q)) {
            const pick = KB.cakes[Math.floor(Math.random() * KB.cakes.length)];
            return `🎲 I pick for you: **${pick.emoji} ${pick.name}** at $${pick.price}!\n\n"${pick.desc}"\n\n📊 ${pick.cal} kcal | ${pick.allergens.length ? '⚠️ ' + pick.allergens.join(', ') : '✅ No major allergens'}\n\nOr click 🎲 "Surprise me" on the Home page to have one added to your cart automatically!`;
        }

        // ── Default / fallback ──

        const suggestions = [
            'Try asking: "What vegan cakes do you have?"',
            'Try asking: "What\'s your cheapest cake?"',
            'Try asking: "Give me a baking tip"',
            'Try asking: "What are your promo codes?"',
            'Try asking: "Recommend a birthday cake"',
            'Try asking: "How does delivery work?"'
        ];
        const suggest = suggestions[Math.floor(Math.random() * suggestions.length)];
        return `Hmm, I'm not sure about that one! 🤔 I know lots about our cakes, baking tips, orders, and delivery.\n\n${suggest}\n\nOr browse the 🏠 Home page to explore all 12 of our cakes!`;
    }

    // ── UI helpers ──────────────────────────────────────────────

    function addBotMsg(text, isTyping) {
        const div = document.createElement('div');
        div.className = 'chat-bot-msg' + (isTyping ? ' chat-typing' : '');
        // Render **bold** markdown
        div.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
        msgDiv.appendChild(div);
        msgDiv.scrollTop = msgDiv.scrollHeight;
        return div;
    }

    function addUserMsg(text) {
        const div = document.createElement('div');
        div.className = 'chat-user-msg';
        div.textContent = text;
        msgDiv.appendChild(div);
        msgDiv.scrollTop = msgDiv.scrollHeight;
    }

    // ── Simulate typing delay ──────────────────────────────────

    function typingDelay(text) {
        return 400 + Math.min(text.length * 8, 1200);
    }

    // ── Init ───────────────────────────────────────────────────

    addBotMsg('Hello! 🍰 I\'m your **Sweet Bites** assistant. Ask me anything about:\n🎂 Cakes & prices · 🌿 Vegan/GF options · 💡 Baking tips · 🎁 Promo codes · 🚚 Delivery');

    icon.addEventListener('click', () => {
        modal.classList.toggle('open');
        if (modal.classList.contains('open')) inputEl.focus();
    });
    closeBtn.addEventListener('click', () => modal.classList.remove('open'));

    function sendMessage() {
        const text = inputEl.value.trim();
        if (!text) return;
        addUserMsg(text);
        inputEl.value = '';
        inputEl.disabled = true;
        sendBtn.disabled = true;

        const typing = addBotMsg('● ● ●', true);
        const reply = getBotReply(text);
        const delay = typingDelay(reply);

        setTimeout(() => {
            typing.remove();
            addBotMsg(reply);
            inputEl.disabled = false;
            sendBtn.disabled = false;
            inputEl.focus();
        }, delay);
    }

    sendBtn.addEventListener('click', sendMessage);
    inputEl.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });

})();