/* ======================================================
   SmartChef AI — Core Application Engine
   ====================================================== */

// ─── State ────────────────────────────────────────────
const state = {
  budget: 500,
  people: 2,
  diet: 'vegetarian',
  time: 30,
  pantry: ['Rice', 'Potato', 'Tomato', 'Onion'],
  apiKey: '',
  mealPlan: null,
};

// ─── Recipe Database ──────────────────────────────────
const RECIPES = [
  // ── Breakfast ──
  {
    id: 'b1', name: 'Poha', type: 'breakfast', diet: ['vegetarian','vegan','any'],
    time: 15, difficulty: 'Easy', calories: 250, costPerServing: 30,
    emoji: '🍚',
    description: 'Light and fluffy flattened rice tempered with mustard seeds, curry leaves, peanuts, and a squeeze of fresh lime.',
    ingredients: ['Poha (Flattened Rice)', 'Onion', 'Peanuts', 'Mustard Seeds', 'Curry Leaves', 'Turmeric', 'Green Chili', 'Lemon', 'Oil', 'Salt'],
    instructions: 'Rinse poha, temper mustard seeds & curry leaves, sauté onion, add turmeric & poha, garnish with lemon & peanuts.'
  },
  {
    id: 'b2', name: 'Upma', type: 'breakfast', diet: ['vegetarian','any'],
    time: 20, difficulty: 'Easy', calories: 220, costPerServing: 25,
    emoji: '🥣',
    description: 'Hearty semolina porridge with mustard seeds, cashews, and mixed vegetables — a South Indian classic.',
    ingredients: ['Semolina (Rava)', 'Onion', 'Green Peas', 'Carrot', 'Mustard Seeds', 'Curry Leaves', 'Cashews', 'Ghee', 'Salt'],
    instructions: 'Roast rava, temper seeds & cashews in ghee, sauté onion & veggies, add water and roasted rava, cook until fluffy.'
  },
  {
    id: 'b3', name: 'Aloo Paratha', type: 'breakfast', diet: ['vegetarian','any'],
    time: 30, difficulty: 'Medium', calories: 350, costPerServing: 35,
    emoji: '🫓',
    description: 'Golden, crispy stuffed flatbread filled with spiced mashed potato, served with fresh yogurt and pickle.',
    ingredients: ['Wheat Flour', 'Potato', 'Onion', 'Green Chili', 'Cumin', 'Coriander', 'Ghee', 'Salt', 'Yogurt'],
    instructions: 'Mash boiled potatoes with spices, stuff into dough balls, roll and cook on tawa with ghee until golden.'
  },
  {
    id: 'b4', name: 'Idli Sambar', type: 'breakfast', diet: ['vegetarian','vegan','any'],
    time: 45, difficulty: 'Medium', calories: 200, costPerServing: 30,
    emoji: '🫕',
    description: 'Fluffy steamed rice cakes paired with aromatic lentil-vegetable stew and coconut chutney.',
    ingredients: ['Idli Batter', 'Toor Dal', 'Sambar Powder', 'Tamarind', 'Onion', 'Tomato', 'Drumstick', 'Mustard Seeds', 'Oil', 'Salt'],
    instructions: 'Steam idli batter, cook toor dal with sambar powder, tamarind and vegetables, temper with mustard seeds.'
  },
  {
    id: 'b5', name: 'Bread Omelette', type: 'breakfast', diet: ['eggetarian','non-veg','any'],
    time: 10, difficulty: 'Easy', calories: 300, costPerServing: 40,
    emoji: '🍳',
    description: 'Quick and protein-packed egg omelette with capsicum and onion, sandwiched in toasted bread.',
    ingredients: ['Eggs', 'Bread', 'Onion', 'Capsicum', 'Green Chili', 'Butter', 'Salt', 'Pepper'],
    instructions: 'Whisk eggs with chopped veggies, pour onto hot pan, cook omelette, sandwich between toasted bread.'
  },
  {
    id: 'b6', name: 'Masala Dosa', type: 'breakfast', diet: ['vegetarian','vegan','any'],
    time: 40, difficulty: 'Hard', calories: 280, costPerServing: 35,
    emoji: '🥞',
    description: 'Crispy, paper-thin fermented crepe filled with spiced potato masala — the crown jewel of South Indian cuisine.',
    ingredients: ['Dosa Batter', 'Potato', 'Onion', 'Mustard Seeds', 'Curry Leaves', 'Turmeric', 'Green Chili', 'Oil', 'Salt'],
    instructions: 'Spread batter thin on hot tawa, cook until golden & crispy, fill with tempered potato masala.'
  },
  {
    id: 'b7', name: 'Besan Chilla', type: 'breakfast', diet: ['vegetarian','vegan','any'],
    time: 15, difficulty: 'Easy', calories: 200, costPerServing: 25,
    emoji: '🫓',
    description: 'Savory gram flour pancakes loaded with onion, tomato, and fresh herbs — high-protein and gluten-free.',
    ingredients: ['Besan (Gram Flour)', 'Onion', 'Tomato', 'Green Chili', 'Coriander', 'Cumin', 'Oil', 'Salt'],
    instructions: 'Mix besan with water & spices, add chopped veggies, pour batter on tawa, cook both sides until golden.'
  },
  {
    id: 'b8', name: 'Paneer Bhurji', type: 'breakfast', diet: ['vegetarian','any'],
    time: 20, difficulty: 'Easy', calories: 280, costPerServing: 60,
    emoji: '🧀',
    description: 'Scrambled cottage cheese cooked with tomatoes, onions and aromatic spices — a protein-rich delight.',
    ingredients: ['Paneer', 'Onion', 'Tomato', 'Green Chili', 'Turmeric', 'Garam Masala', 'Coriander', 'Oil', 'Salt'],
    instructions: 'Sauté onion & tomato, crumble paneer, add spices, cook until dry and well mixed.'
  },

  // ── Lunch ──
  {
    id: 'l1', name: 'Jeera Rice + Dal Tadka', type: 'lunch', diet: ['vegetarian','vegan','any'],
    time: 30, difficulty: 'Easy', calories: 400, costPerServing: 40,
    emoji: '🍛',
    description: 'Fragrant cumin-tempered basmati rice paired with smoky yellow lentils — the ultimate comfort meal.',
    ingredients: ['Rice', 'Cumin Seeds', 'Ghee', 'Toor Dal', 'Onion', 'Tomato', 'Garlic', 'Turmeric', 'Red Chili', 'Coriander', 'Salt'],
    instructions: 'Cook rice with cumin in ghee. Pressure cook dal, temper with garlic, onion, tomato & spices.'
  },
  {
    id: 'l2', name: 'Rajma Chawal', type: 'lunch', diet: ['vegetarian','vegan','any'],
    time: 45, difficulty: 'Medium', calories: 450, costPerServing: 45,
    emoji: '🫘',
    description: 'Rich, creamy kidney bean curry in a tomato-onion gravy, served over steamed basmati rice.',
    ingredients: ['Rajma (Kidney Beans)', 'Rice', 'Onion', 'Tomato', 'Ginger', 'Garlic', 'Garam Masala', 'Cumin', 'Oil', 'Salt'],
    instructions: 'Soak & pressure cook rajma. Make onion-tomato gravy with spices, simmer rajma in gravy, serve with rice.'
  },
  {
    id: 'l3', name: 'Chole Rice', type: 'lunch', diet: ['vegetarian','vegan','any'],
    time: 40, difficulty: 'Medium', calories: 420, costPerServing: 40,
    emoji: '🍲',
    description: 'Spiced chickpea curry with a tangy, robust gravy served alongside fluffy steamed rice.',
    ingredients: ['Chickpeas', 'Rice', 'Onion', 'Tomato', 'Chole Masala', 'Ginger', 'Garlic', 'Tea Bag', 'Oil', 'Salt'],
    instructions: 'Soak & cook chickpeas (boil with tea bag for color). Make masala gravy, simmer chole, serve with rice.'
  },
  {
    id: 'l4', name: 'Tomato Rice', type: 'lunch', diet: ['vegetarian','vegan','any'],
    time: 25, difficulty: 'Easy', calories: 350, costPerServing: 30,
    emoji: '🍅',
    description: 'Tangy, vibrant one-pot rice cooked with fresh tomatoes, aromatic spices and crunchy peanuts.',
    ingredients: ['Rice', 'Tomato', 'Onion', 'Peanuts', 'Mustard Seeds', 'Curry Leaves', 'Red Chili', 'Turmeric', 'Oil', 'Salt'],
    instructions: 'Temper seeds, sauté onion & tomato, add spices, mix in cooked rice, garnish with peanuts & coriander.'
  },
  {
    id: 'l5', name: 'Aloo Curry + Roti', type: 'lunch', diet: ['vegetarian','any'],
    time: 35, difficulty: 'Medium', calories: 380, costPerServing: 35,
    emoji: '🥔',
    description: 'Hearty potato curry in a spiced tomato-onion gravy, served with soft, warm chapatis.',
    ingredients: ['Potato', 'Onion', 'Tomato', 'Wheat Flour', 'Ginger', 'Garlic', 'Turmeric', 'Red Chili', 'Garam Masala', 'Oil', 'Salt'],
    instructions: 'Make dough for roti. Fry potatoes, cook onion-tomato gravy with spices, simmer aloo. Roll & cook rotis.'
  },
  {
    id: 'l6', name: 'Egg Fried Rice', type: 'lunch', diet: ['eggetarian','non-veg','any'],
    time: 20, difficulty: 'Easy', calories: 400, costPerServing: 45,
    emoji: '🥚',
    description: 'Wok-tossed rice with scrambled eggs, crisp vegetables, soy sauce, and a touch of sesame.',
    ingredients: ['Rice', 'Eggs', 'Onion', 'Carrot', 'Capsicum', 'Soy Sauce', 'Garlic', 'Spring Onion', 'Oil', 'Salt', 'Pepper'],
    instructions: 'Cook rice and cool. Scramble eggs, stir-fry veggies with garlic, add rice & soy sauce, toss on high heat.'
  },
  {
    id: 'l7', name: 'Chicken Biryani', type: 'lunch', diet: ['non-veg','any'],
    time: 60, difficulty: 'Hard', calories: 550, costPerServing: 80,
    emoji: '🍗',
    description: 'Layered, aromatic basmati rice with tender marinated chicken, saffron, and crispy fried onions.',
    ingredients: ['Chicken', 'Basmati Rice', 'Onion', 'Yogurt', 'Ginger-Garlic Paste', 'Biryani Masala', 'Saffron', 'Mint', 'Ghee', 'Salt'],
    instructions: 'Marinate chicken in yogurt & spices. Par-boil rice. Layer chicken & rice, add saffron milk, dum cook 25 min.'
  },
  {
    id: 'l8', name: 'Palak Paneer + Naan', type: 'lunch', diet: ['vegetarian','any'],
    time: 40, difficulty: 'Medium', calories: 450, costPerServing: 70,
    emoji: '🥬',
    description: 'Creamy spinach curry with soft paneer cubes, served with fluffy garlic naan.',
    ingredients: ['Spinach', 'Paneer', 'Onion', 'Tomato', 'Garlic', 'Green Chili', 'Cream', 'Garam Masala', 'Flour', 'Yeast', 'Butter', 'Salt'],
    instructions: 'Blanch & purée spinach. Cook onion-tomato base, add spinach purée & paneer. Make naan dough, cook on tawa.'
  },
  {
    id: 'l9', name: 'Dal Khichdi', type: 'lunch', diet: ['vegetarian','vegan','any'],
    time: 30, difficulty: 'Easy', calories: 350, costPerServing: 25,
    emoji: '🥘',
    description: 'Comforting one-pot rice and lentil dish seasoned with ghee, cumin, and served with pickle.',
    ingredients: ['Rice', 'Moong Dal', 'Cumin', 'Turmeric', 'Ghee', 'Ginger', 'Green Chili', 'Salt'],
    instructions: 'Wash rice & dal. Pressure cook with spices. Temper with cumin & ghee, serve with pickle & papad.'
  },
  {
    id: 'l10', name: 'Veg Pulao', type: 'lunch', diet: ['vegetarian','any'],
    time: 30, difficulty: 'Easy', calories: 380, costPerServing: 35,
    emoji: '🥗',
    description: 'Aromatic one-pot rice with seasonal vegetables, whole spices, and a drizzle of ghee.',
    ingredients: ['Rice', 'Onion', 'Carrot', 'Green Peas', 'Beans', 'Bay Leaf', 'Cinnamon', 'Cardamom', 'Ghee', 'Salt'],
    instructions: 'Sauté whole spices in ghee, add onion & veggies, add rice & water, cook until fluffy.'
  },

  // ── Dinner ──
  {
    id: 'd1', name: 'Roti + Mixed Veg Curry', type: 'dinner', diet: ['vegetarian','any'],
    time: 30, difficulty: 'Easy', calories: 300, costPerServing: 35,
    emoji: '🥘',
    description: 'Soft whole-wheat rotis with a colorful medley of seasonal vegetables in a light, spiced gravy.',
    ingredients: ['Wheat Flour', 'Potato', 'Carrot', 'Green Peas', 'Beans', 'Onion', 'Tomato', 'Garam Masala', 'Turmeric', 'Oil', 'Salt'],
    instructions: 'Make roti dough. Sauté onion-tomato, add chopped veggies, season, cook till tender. Roll & cook rotis.'
  },
  {
    id: 'd2', name: 'Dal Tadka + Steamed Rice', type: 'dinner', diet: ['vegetarian','vegan','any'],
    time: 25, difficulty: 'Easy', calories: 350, costPerServing: 30,
    emoji: '🍛',
    description: 'Smoky, tempered yellow lentils with garlic, cumin, and dried red chili, served over fluffy rice.',
    ingredients: ['Toor Dal', 'Rice', 'Onion', 'Tomato', 'Garlic', 'Cumin', 'Dried Red Chili', 'Ghee', 'Turmeric', 'Salt'],
    instructions: 'Pressure cook dal with turmeric. Cook rice. Temper cumin, garlic, chili in ghee, pour over dal.'
  },
  {
    id: 'd3', name: 'Paneer Tikka + Roti', type: 'dinner', diet: ['vegetarian','any'],
    time: 35, difficulty: 'Medium', calories: 380, costPerServing: 65,
    emoji: '🧀',
    description: 'Smoky, charred paneer cubes marinated in spiced yogurt, served with warm buttered rotis.',
    ingredients: ['Paneer', 'Yogurt', 'Capsicum', 'Onion', 'Tikka Masala', 'Lemon', 'Wheat Flour', 'Butter', 'Oil', 'Salt'],
    instructions: 'Marinate paneer & veggies in yogurt-masala. Grill or pan-fry till charred. Make rotis, serve together.'
  },
  {
    id: 'd4', name: 'Egg Curry + Rice', type: 'dinner', diet: ['eggetarian','non-veg','any'],
    time: 30, difficulty: 'Medium', calories: 400, costPerServing: 45,
    emoji: '🥚',
    description: 'Boiled eggs simmered in a rich, aromatic onion-tomato curry served with steamed basmati rice.',
    ingredients: ['Eggs', 'Rice', 'Onion', 'Tomato', 'Ginger-Garlic Paste', 'Turmeric', 'Red Chili', 'Garam Masala', 'Oil', 'Salt'],
    instructions: 'Boil eggs. Cook onion-tomato gravy with spices, add halved eggs, simmer. Serve with steamed rice.'
  },
  {
    id: 'd5', name: 'Chicken Curry + Roti', type: 'dinner', diet: ['non-veg','any'],
    time: 45, difficulty: 'Medium', calories: 450, costPerServing: 75,
    emoji: '🍗',
    description: 'Tender chicken pieces slow-cooked in a rich, spiced gravy with warm, soft whole-wheat chapatis.',
    ingredients: ['Chicken', 'Wheat Flour', 'Onion', 'Tomato', 'Ginger-Garlic Paste', 'Yogurt', 'Garam Masala', 'Turmeric', 'Oil', 'Salt'],
    instructions: 'Cook onion-tomato base, add chicken & yogurt, simmer with spices. Roll & cook rotis.'
  },
  {
    id: 'd6', name: 'Aloo Gobi + Roti', type: 'dinner', diet: ['vegetarian','vegan','any'],
    time: 30, difficulty: 'Easy', calories: 280, costPerServing: 30,
    emoji: '🥦',
    description: 'Classic dry-style cauliflower and potato curry with cumin and turmeric, served with rotis.',
    ingredients: ['Potato', 'Cauliflower', 'Onion', 'Tomato', 'Wheat Flour', 'Cumin', 'Turmeric', 'Red Chili', 'Coriander', 'Oil', 'Salt'],
    instructions: 'Fry potato & cauliflower. Cook with onion, tomato & spices until dry. Make rotis.'
  },
  {
    id: 'd7', name: 'Vegetable Soup + Toast', type: 'dinner', diet: ['vegetarian','vegan','any'],
    time: 20, difficulty: 'Easy', calories: 180, costPerServing: 25,
    emoji: '🍵',
    description: 'A warm, nourishing bowl of mixed vegetable soup with herbs, served with crispy garlic toast.',
    ingredients: ['Carrot', 'Potato', 'Onion', 'Tomato', 'Celery', 'Garlic', 'Bread', 'Butter', 'Pepper', 'Salt'],
    instructions: 'Boil veggies, blend half for creaminess, season. Toast bread with garlic butter.'
  },
  {
    id: 'd8', name: 'Mushroom Masala + Rice', type: 'dinner', diet: ['vegetarian','any'],
    time: 35, difficulty: 'Medium', calories: 320, costPerServing: 55,
    emoji: '🍄',
    description: 'Juicy mushrooms cooked in a creamy, spiced cashew-tomato gravy, served with fragrant rice.',
    ingredients: ['Mushrooms', 'Rice', 'Onion', 'Tomato', 'Cashews', 'Ginger-Garlic Paste', 'Cream', 'Garam Masala', 'Oil', 'Salt'],
    instructions: 'Sauté mushrooms. Blend cashew-tomato paste, cook with spices, add mushrooms, simmer. Serve with rice.'
  },
  {
    id: 'd9', name: 'Jeera Rice', type: 'dinner', diet: ['vegetarian','vegan','any'],
    time: 20, difficulty: 'Easy', calories: 300, costPerServing: 25,
    emoji: '🍚',
    description: 'Simple, fragrant basmati rice tempered with cumin seeds and ghee — a perfect light dinner.',
    ingredients: ['Rice', 'Cumin Seeds', 'Ghee', 'Bay Leaf', 'Salt'],
    instructions: 'Heat ghee, add cumin & bay leaf, sauté. Add washed rice & water, cook until fluffy.'
  },
];

// ─── Pantry Quick-Match Recipes ───────────────────────
const PANTRY_RECIPES = [
  {
    name: 'Jeera Rice',
    emoji: '🍚',
    requiredPantry: ['Rice'],
    meta: '20 min · Easy · ₹25/serving',
    description: 'Fragrant basmati rice with cumin seeds and ghee.'
  },
  {
    name: 'Aloo Curry',
    emoji: '🥔',
    requiredPantry: ['Potato', 'Tomato', 'Onion'],
    meta: '30 min · Medium · ₹35/serving',
    description: 'Spiced potato curry in tomato-onion gravy.'
  },
  {
    name: 'Tomato Rice',
    emoji: '🍅',
    requiredPantry: ['Rice', 'Tomato', 'Onion'],
    meta: '25 min · Easy · ₹30/serving',
    description: 'One-pot tangy rice with fresh tomatoes and peanuts.'
  },
  {
    name: 'Onion Rice',
    emoji: '🧅',
    requiredPantry: ['Rice', 'Onion'],
    meta: '20 min · Easy · ₹20/serving',
    description: 'Simple caramelized onion rice with whole spices.'
  },
  {
    name: 'Aloo Fry',
    emoji: '🍟',
    requiredPantry: ['Potato'],
    meta: '15 min · Easy · ₹20/serving',
    description: 'Crispy pan-fried potato with cumin and turmeric.'
  },
  {
    name: 'Tomato Chutney',
    emoji: '🌶️',
    requiredPantry: ['Tomato', 'Onion'],
    meta: '10 min · Easy · ₹15/serving',
    description: 'Tangy, spiced tomato chutney for dosa or rice.'
  },
];

// ─── Ingredient Substitutions Database ────────────────
const SUBSTITUTIONS_DB = [
  { original: 'Ghee', replacement: 'Oil or Butter', note: 'Use any neutral oil for vegan option' },
  { original: 'Paneer', replacement: 'Tofu', note: 'Press tofu firm for best texture' },
  { original: 'Yogurt', replacement: 'Coconut Yogurt', note: 'Works great for marinades' },
  { original: 'Cream', replacement: 'Cashew Paste', note: 'Soak cashews 2hr, blend smooth' },
  { original: 'Wheat Flour', replacement: 'Millet Flour', note: 'Gluten-free alternative' },
  { original: 'Rice', replacement: 'Quinoa', note: 'Higher protein, similar cook method' },
  { original: 'Chicken', replacement: 'Soy Chunks', note: 'Rehydrate before cooking' },
  { original: 'Eggs', replacement: 'Chickpea Flour Omelette', note: 'Mix besan with water & spices' },
  { original: 'Butter', replacement: 'Olive Oil', note: 'Heart-healthy swap' },
  { original: 'Sugar', replacement: 'Jaggery', note: 'Natural sweetener with minerals' },
  { original: 'Onion', replacement: 'Leek or Shallots', note: 'Milder flavor, same technique' },
  { original: 'Tomato', replacement: 'Tamarind Paste', note: 'For sourness in curries' },
  { original: 'Mushrooms', replacement: 'Jackfruit', note: 'Similar meaty texture' },
  { original: 'Basmati Rice', replacement: 'Brown Rice', note: 'Higher fiber, needs more water' },
  { original: 'Soy Sauce', replacement: 'Tamari', note: 'Gluten-free soy alternative' },
];

// ─── DOM References ───────────────────────────────────
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const DOM = {
  budgetSlider: $('#budgetSlider'),
  budgetDisplay: $('#budgetDisplay'),
  peopleSelector: $('#peopleSelector'),
  dietSelect: $('#dietSelect'),
  timeSelect: $('#timeSelect'),
  pantryTags: $('#pantryTags'),
  pantryInput: $('#pantryInput'),
  addPantryBtn: $('#addPantryBtn'),
  quickRecipeGrid: $('#quickRecipeGrid'),
  quickRecipesSection: $('#quickRecipesSection'),
  generateBtn: $('#generateBtn'),
  skeletonLoader: $('#skeletonLoader'),
  dashboard: $('#dashboard'),
  dashboardSubtitle: $('#dashboardSubtitle'),
  // Budget
  budgetRing: $('#budgetRing'),
  ringAmount: $('#ringAmount'),
  statBudget: $('#statBudget'),
  statCost: $('#statCost'),
  statSavings: $('#statSavings'),
  statStatus: $('#statStatus'),
  // Meals
  breakfastName: $('#breakfastName'),
  breakfastDesc: $('#breakfastDesc'),
  breakfastTags: $('#breakfastTags'),
  breakfastIngredients: $('#breakfastIngredients'),
  lunchName: $('#lunchName'),
  lunchDesc: $('#lunchDesc'),
  lunchTags: $('#lunchTags'),
  lunchIngredients: $('#lunchIngredients'),
  dinnerName: $('#dinnerName'),
  dinnerDesc: $('#dinnerDesc'),
  dinnerTags: $('#dinnerTags'),
  dinnerIngredients: $('#dinnerIngredients'),
  // Grocery
  groceryList: $('#groceryList'),
  groceryTotalBar: $('#groceryTotalBar'),
  groceryTotalValue: $('#groceryTotalValue'),
  // Substitutions
  substitutionsList: $('#substitutionsList'),
  // Feasibility
  feasibilityGrid: $('#feasibilityGrid'),
  feasibilityBarFill: $('#feasibilityBarFill'),
  feasibilityTipsList: $('#feasibilityTipsList'),
  // API
  apiToggleBtn: $('#apiToggleBtn'),
  apiPanel: $('#apiPanel'),
  apiKeyInput: $('#apiKeyInput'),
  apiSaveBtn: $('#apiSaveBtn'),
  // Toast
  toast: $('#toast'),
};

// ─── Init ─────────────────────────────────────────────
function init() {
  renderPantryTags();
  renderQuickRecipes();
  bindEvents();
  // Restore API key from localStorage
  const savedKey = localStorage.getItem('smartchef_api_key');
  if (savedKey) {
    state.apiKey = savedKey;
    DOM.apiToggleBtn.classList.add('connected');
  }
}

// ─── Event Binding ────────────────────────────────────
function bindEvents() {
  // Budget slider
  DOM.budgetSlider.addEventListener('input', (e) => {
    state.budget = parseInt(e.target.value);
    DOM.budgetDisplay.textContent = `₹${state.budget}`;
  });

  // People selector
  DOM.peopleSelector.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      DOM.peopleSelector.querySelector('.active')?.classList.remove('active');
      btn.classList.add('active');
      state.people = parseInt(btn.dataset.value);
    });
  });

  // Diet
  DOM.dietSelect.addEventListener('change', (e) => {
    state.diet = e.target.value;
  });

  // Time
  DOM.timeSelect.addEventListener('change', (e) => {
    state.time = parseInt(e.target.value);
  });

  // Pantry input
  DOM.pantryInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addPantryItem();
  });
  DOM.addPantryBtn.addEventListener('click', addPantryItem);

  // Generate
  DOM.generateBtn.addEventListener('click', generateMealPlan);

  // API toggle
  DOM.apiToggleBtn.addEventListener('click', () => {
    DOM.apiPanel.classList.toggle('open');
  });

  // API save
  DOM.apiSaveBtn.addEventListener('click', () => {
    const key = DOM.apiKeyInput.value.trim();
    if (key) {
      state.apiKey = key;
      localStorage.setItem('smartchef_api_key', key);
      DOM.apiToggleBtn.classList.add('connected');
      DOM.apiPanel.classList.remove('open');
      showToast('Gemini API key saved! AI generation enabled.', 'success');
    } else {
      state.apiKey = '';
      localStorage.removeItem('smartchef_api_key');
      DOM.apiToggleBtn.classList.remove('connected');
      showToast('API key cleared. Using local planner.', 'success');
    }
  });
}

// ─── Pantry Management ────────────────────────────────
function addPantryItem() {
  const val = DOM.pantryInput.value.trim();
  if (!val) return;
  const normalized = val.charAt(0).toUpperCase() + val.slice(1).toLowerCase();
  if (state.pantry.some(p => p.toLowerCase() === normalized.toLowerCase())) {
    showToast(`${normalized} is already in your pantry!`, 'error');
    return;
  }
  state.pantry.push(normalized);
  DOM.pantryInput.value = '';
  renderPantryTags();
  renderQuickRecipes();
}

function removePantryItem(item) {
  state.pantry = state.pantry.filter(p => p !== item);
  renderPantryTags();
  renderQuickRecipes();
}

function renderPantryTags() {
  DOM.pantryTags.innerHTML = state.pantry.map(item => `
    <span class="pantry-tag">
      ${item}
      <button class="remove-tag" onclick="removePantryItem('${item}')" aria-label="Remove ${item}">✕</button>
    </span>
  `).join('');
}

// ─── Quick Recipes ────────────────────────────────────
function renderQuickRecipes() {
  const pantryLower = state.pantry.map(p => p.toLowerCase());
  const matched = PANTRY_RECIPES.filter(r =>
    r.requiredPantry.every(ing => pantryLower.includes(ing.toLowerCase()))
  );

  if (matched.length === 0) {
    DOM.quickRecipesSection.style.display = 'none';
    return;
  }

  DOM.quickRecipesSection.style.display = '';
  DOM.quickRecipeGrid.innerHTML = matched.map(r => `
    <div class="quick-recipe-card">
      <div class="quick-recipe-header">
        <span class="quick-recipe-emoji-badge">${r.emoji}</span>
        <span class="quick-recipe-arrow">→</span>
      </div>
      <h3 class="quick-recipe-name">${r.name}</h3>
      <p class="quick-recipe-description">${r.description || ''}</p>
      <div class="quick-recipe-chips">
        ${r.meta.split(' · ').map(m => `<span class="quick-recipe-chip">${m}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

// ─── Meal Plan Generation ─────────────────────────────
async function generateMealPlan() {
  DOM.generateBtn.classList.add('loading');
  DOM.dashboard.classList.remove('visible');
  DOM.skeletonLoader.classList.add('active');

  // Scroll to skeleton
  DOM.skeletonLoader.scrollIntoView({ behavior: 'smooth', block: 'start' });

  try {
    let plan;
    if (state.apiKey) {
      plan = await generateWithGemini();
    } else {
      // Simulate slight delay for local engine
      await sleep(1200);
      plan = generateLocally();
    }

    state.mealPlan = plan;
    renderDashboard(plan);
  } catch (err) {
    console.error('Generation error:', err);
    showToast('Generation failed. Using local engine instead.', 'error');
    await sleep(600);
    const plan = generateLocally();
    state.mealPlan = plan;
    renderDashboard(plan);
  } finally {
    DOM.generateBtn.classList.remove('loading');
    DOM.skeletonLoader.classList.remove('active');
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ─── Local Engine ─────────────────────────────────────
function generateLocally() {
  const { budget, people, diet, time } = state;
  const perMealBudget = budget / 3;

  // Filter recipes
  const filterRecipes = (type) => {
    return RECIPES.filter(r => {
      if (r.type !== type) return false;
      if (diet !== 'any' && !r.diet.includes(diet)) return false;
      if (r.time > time) return false;
      if (r.costPerServing * people > perMealBudget * 1.2) return false; // 20% tolerance
      return true;
    });
  };

  const pickBest = (candidates) => {
    if (candidates.length === 0) {
      // Fallback: relax filters
      const relaxed = RECIPES.filter(r => r.type === candidates._type);
      return relaxed[Math.floor(Math.random() * relaxed.length)] || RECIPES[0];
    }
    // Pick randomly from top candidates (weighted toward cheaper options)
    candidates.sort((a, b) => a.costPerServing - b.costPerServing);
    const topHalf = candidates.slice(0, Math.max(2, Math.ceil(candidates.length / 2)));
    return topHalf[Math.floor(Math.random() * topHalf.length)];
  };

  const breakfastCandidates = filterRecipes('breakfast');
  breakfastCandidates._type = 'breakfast';
  const lunchCandidates = filterRecipes('lunch');
  lunchCandidates._type = 'lunch';
  const dinnerCandidates = filterRecipes('dinner');
  dinnerCandidates._type = 'dinner';

  const breakfast = pickBest(breakfastCandidates);
  const lunch = pickBest(lunchCandidates);
  const dinner = pickBest(dinnerCandidates);

  // Calculate costs
  const totalCost = (breakfast.costPerServing + lunch.costPerServing + dinner.costPerServing) * people;
  const savings = budget - totalCost;

  // Build grocery list (exclude pantry items)
  const pantryLower = state.pantry.map(p => p.toLowerCase());
  const allIngredients = new Map();
  [breakfast, lunch, dinner].forEach(meal => {
    meal.ingredients.forEach(ing => {
      const key = ing.toLowerCase();
      if (!allIngredients.has(key)) {
        allIngredients.set(key, {
          name: ing,
          inPantry: pantryLower.some(p => key.includes(p.toLowerCase()) || p.toLowerCase().includes(key)),
          cost: Math.round(10 + Math.random() * 30) // Estimated per-item cost
        });
      }
    });
  });

  const groceryItems = [];
  const pantryItems = [];
  allIngredients.forEach((val) => {
    if (val.inPantry) {
      pantryItems.push(val);
    } else {
      groceryItems.push(val);
    }
  });

  const groceryTotal = groceryItems.reduce((sum, g) => sum + g.cost, 0);

  // Substitutions (pick ones relevant to the meal plan ingredients)
  const mealIngLower = [...allIngredients.keys()];
  const substitutions = SUBSTITUTIONS_DB.filter(s =>
    mealIngLower.some(ing => ing.includes(s.original.toLowerCase()))
  ).slice(0, 6);

  // If not enough, add generic ones
  if (substitutions.length < 4) {
    const extras = SUBSTITUTIONS_DB.filter(s => !substitutions.includes(s));
    substitutions.push(...extras.slice(0, 6 - substitutions.length));
  }

  // Feasibility
  const budgetUsagePercent = Math.min(100, Math.round((totalCost / budget) * 100));
  let feasibilityStatus, feasibilityColor;
  if (budgetUsagePercent <= 70) {
    feasibilityStatus = 'feasible';
    feasibilityColor = 'positive';
  } else if (budgetUsagePercent <= 95) {
    feasibilityStatus = 'tight';
    feasibilityColor = 'neutral';
  } else {
    feasibilityStatus = 'over';
    feasibilityColor = 'negative';
  }

  // Tips
  const tips = generateBudgetTips(budget, totalCost, people, diet, state.pantry);

  return {
    breakfast, lunch, dinner,
    totalCost, savings, budgetUsagePercent,
    feasibilityStatus, feasibilityColor,
    groceryItems, pantryItems, groceryTotal,
    substitutions, tips,
    totalCalories: (breakfast.calories + lunch.calories + dinner.calories),
  };
}

function generateBudgetTips(budget, cost, people, diet, pantry) {
  const tips = [];

  if (cost > budget) {
    tips.push('Consider reducing portions or choosing simpler recipes to stay within budget.');
    tips.push('Buy seasonal vegetables in bulk from local markets for lower prices.');
  }
  if (people >= 4) {
    tips.push('Cooking in large batches is more cost-efficient — prep ingredients together.');
  }
  if (diet === 'non-veg') {
    tips.push('Swap one non-veg meal with a dal or paneer dish to save ₹30-50 per day.');
  }
  if (pantry.length < 5) {
    tips.push('Stocking up on staples (dal, rice, oil, spices) helps reduce daily shopping needs.');
  }
  tips.push('Buying whole spices instead of powdered ones is cheaper and more flavorful.');
  tips.push('Use leftover rice for quick fried rice or pulao the next day to reduce waste.');

  if (budget >= 800) {
    tips.push('Your budget allows for premium ingredients — consider adding nuts, paneer, or fresh herbs.');
  }

  return tips.slice(0, 5);
}

// ─── Gemini API Engine ────────────────────────────────
async function generateWithGemini() {
  const prompt = `You are SmartChef AI, an expert Indian cooking planner. Generate a complete daily meal plan based on these inputs:

Budget: ₹${state.budget} for ${state.people} people
Dietary Preference: ${state.diet}
Max Cooking Time per meal: ${state.time} minutes
Ingredients already available (pantry): ${state.pantry.join(', ')}

Return a JSON object (and ONLY a JSON object, no markdown, no explanation) with this exact structure:
{
  "breakfast": {
    "name": "...",
    "emoji": "...",
    "description": "...",
    "difficulty": "Easy|Medium|Hard",
    "time": number,
    "calories": number,
    "costPerServing": number,
    "ingredients": ["..."],
    "instructions": "..."
  },
  "lunch": { same structure },
  "dinner": { same structure },
  "groceryItems": [{ "name": "...", "inPantry": boolean, "cost": number }],
  "substitutions": [{ "original": "...", "replacement": "...", "note": "..." }],
  "tips": ["..."]
}

Rules:
- All costs should be in INR (₹)
- costPerServing is per person
- Mark grocery items as inPantry:true if they match the user's pantry list
- Include 4-6 ingredient substitutions relevant to the meals
- Include 4-5 smart budget tips
- Keep recipes realistic, delicious, and Indian cuisine focused
- Respect the dietary preference strictly
- Stay within the budget (total cost for all meals × people ≤ budget)`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${state.apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 4096,
        }
      })
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini API error: ${response.status}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

  // Parse JSON from response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('Could not parse Gemini response');

  const parsed = JSON.parse(jsonMatch[0]);

  // Transform to our format
  const people = state.people;
  const totalCost = (parsed.breakfast.costPerServing + parsed.lunch.costPerServing + parsed.dinner.costPerServing) * people;
  const savings = state.budget - totalCost;
  const budgetUsagePercent = Math.min(100, Math.round((totalCost / state.budget) * 100));

  let feasibilityStatus;
  if (budgetUsagePercent <= 70) feasibilityStatus = 'feasible';
  else if (budgetUsagePercent <= 95) feasibilityStatus = 'tight';
  else feasibilityStatus = 'over';

  const groceryItems = (parsed.groceryItems || []).filter(g => !g.inPantry);
  const pantryItems = (parsed.groceryItems || []).filter(g => g.inPantry);
  const groceryTotal = groceryItems.reduce((s, g) => s + (g.cost || 0), 0);

  return {
    breakfast: parsed.breakfast,
    lunch: parsed.lunch,
    dinner: parsed.dinner,
    totalCost,
    savings,
    budgetUsagePercent,
    feasibilityStatus,
    feasibilityColor: feasibilityStatus === 'feasible' ? 'positive' : feasibilityStatus === 'tight' ? 'neutral' : 'negative',
    groceryItems,
    pantryItems,
    groceryTotal,
    substitutions: parsed.substitutions || [],
    tips: parsed.tips || [],
    totalCalories: (parsed.breakfast.calories || 0) + (parsed.lunch.calories || 0) + (parsed.dinner.calories || 0),
  };
}

// ─── Render Dashboard ─────────────────────────────────
function renderDashboard(plan) {
  DOM.dashboard.classList.add('visible');

  // Subtitle
  DOM.dashboardSubtitle.textContent = `${state.diet === 'any' ? 'All cuisines' : capitalize(state.diet)} · ${state.people} ${state.people === 1 ? 'person' : 'people'} · ₹${state.budget} budget`;

  // Budget tracker
  renderBudgetTracker(plan);

  // Meal cards
  renderMealCard('breakfast', plan.breakfast);
  renderMealCard('lunch', plan.lunch);
  renderMealCard('dinner', plan.dinner);

  // Grocery list
  renderGroceryList(plan);

  // Substitutions
  renderSubstitutions(plan.substitutions);

  // Feasibility
  renderFeasibility(plan);

  // Scroll to dashboard
  setTimeout(() => {
    DOM.dashboard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 200);

  // Re-trigger animations
  DOM.dashboard.querySelectorAll('.fade-in-up').forEach(el => {
    el.style.animation = 'none';
    el.offsetHeight; // trigger reflow
    el.style.animation = '';
  });
}

function renderBudgetTracker(plan) {
  const { totalCost, savings, budgetUsagePercent, feasibilityStatus } = plan;
  const circumference = 2 * Math.PI * 68; // r=68

  // Animate ring
  const offset = circumference - (circumference * Math.min(budgetUsagePercent, 100) / 100);
  DOM.budgetRing.style.strokeDashoffset = offset;

  // Ring center amount
  animateCounter(DOM.ringAmount, totalCost, '₹');

  // Stats
  DOM.statBudget.textContent = `₹${state.budget}`;
  DOM.statCost.textContent = `₹${totalCost}`;
  DOM.statCost.className = `budget-stat-value ${savings >= 0 ? 'neutral' : 'negative'}`;
  DOM.statSavings.textContent = `₹${Math.abs(savings)}`;
  DOM.statSavings.className = `budget-stat-value ${savings >= 0 ? 'positive' : 'negative'}`;

  // Status badge
  const statusLabels = { feasible: '✓ Feasible', tight: '⚡ Tight', over: '⚠ Over Budget' };
  DOM.statStatus.innerHTML = `<span class="status-badge ${feasibilityStatus}">${statusLabels[feasibilityStatus]}</span>`;
}

function animateCounter(el, target, prefix = '') {
  let current = 0;
  const step = Math.ceil(target / 40);
  const interval = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(interval);
    }
    el.textContent = `${prefix}${current}`;
  }, 25);
}

function renderMealCard(type, meal) {
  const nameEl = DOM[`${type}Name`];
  const descEl = DOM[`${type}Desc`];
  const tagsEl = DOM[`${type}Tags`];
  const ingEl = DOM[`${type}Ingredients`];

  nameEl.textContent = `${meal.emoji || '🍽️'} ${meal.name}`;
  descEl.textContent = meal.description;

  // Tags
  const difficultyClass = `difficulty-${(meal.difficulty || 'easy').toLowerCase()}`;
  tagsEl.innerHTML = `
    <span class="meal-tag"><span class="tag-icon">⏱️</span> ${meal.time} min</span>
    <span class="meal-tag"><span class="tag-icon">🔥</span> ${meal.calories} cal</span>
    <span class="meal-tag"><span class="tag-icon">💰</span> ₹${meal.costPerServing * state.people}</span>
    <span class="meal-tag ${difficultyClass}"><span class="tag-icon">📊</span> ${meal.difficulty}</span>
  `;

  // Ingredients
  const pantryLower = state.pantry.map(p => p.toLowerCase());
  ingEl.innerHTML = (meal.ingredients || []).map(ing => {
    const inPantry = pantryLower.some(p => ing.toLowerCase().includes(p) || p.includes(ing.toLowerCase()));
    return `<span class="ingredient-chip ${inPantry ? 'in-pantry' : ''}">${inPantry ? '✓ ' : ''}${ing}</span>`;
  }).join('');
}

function renderGroceryList(plan) {
  const { groceryItems, pantryItems, groceryTotal } = plan;

  if (groceryItems.length === 0 && pantryItems.length === 0) {
    DOM.groceryList.innerHTML = '<p style="color:var(--text-tertiary);">You have everything you need!</p>';
    DOM.groceryTotalBar.style.display = 'none';
    return;
  }

  let html = '';

  // Items to buy
  if (groceryItems.length > 0) {
    html += `<div style="font-size:0.7rem;color:var(--text-tertiary);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:8px;margin-top:4px;">🛒 Need to Buy</div>`;
    groceryItems.forEach((item, i) => {
      html += `
        <div class="grocery-item" id="groceryItem${i}">
          <label class="grocery-checkbox">
            <input type="checkbox" onchange="toggleGroceryItem(${i})">
            <span class="checkmark">✓</span>
          </label>
          <span class="grocery-name">${item.name}</span>
          <span class="grocery-cost">₹${item.cost}</span>
        </div>
      `;
    });
  }

  // Already have
  if (pantryItems.length > 0) {
    html += `<div style="font-size:0.7rem;color:var(--accent-emerald);text-transform:uppercase;letter-spacing:0.05em;margin-top:16px;margin-bottom:8px;">✓ Already in Kitchen</div>`;
    pantryItems.forEach(item => {
      html += `
        <div class="grocery-item checked" style="opacity:0.6;">
          <label class="grocery-checkbox">
            <input type="checkbox" checked disabled>
            <span class="checkmark">✓</span>
          </label>
          <span class="grocery-name" style="text-decoration:line-through;">${item.name}</span>
          <span class="grocery-cost" style="color:var(--accent-emerald);">Free</span>
        </div>
      `;
    });
  }

  DOM.groceryList.innerHTML = html;
  DOM.groceryTotalBar.style.display = 'flex';
  DOM.groceryTotalValue.textContent = `₹${groceryTotal}`;
}

function toggleGroceryItem(index) {
  const item = document.getElementById(`groceryItem${index}`);
  if (item) {
    item.classList.toggle('checked');
  }
}

function renderSubstitutions(substitutions) {
  if (!substitutions || substitutions.length === 0) {
    DOM.substitutionsList.innerHTML = '<p style="color:var(--text-tertiary); font-size:0.85rem;">No substitutions needed for this plan!</p>';
    return;
  }

  DOM.substitutionsList.innerHTML = substitutions.map(s => `
    <div class="substitution-item">
      <span class="sub-original">${s.original}</span>
      <span class="sub-arrow">→</span>
      <span class="sub-replacement">${s.replacement}</span>
      <span class="sub-note">${s.note}</span>
    </div>
  `).join('');
}

function renderFeasibility(plan) {
  const { totalCost, savings, budgetUsagePercent, totalCalories, tips, feasibilityStatus } = plan;
  const costPerPerson = Math.round(totalCost / state.people);

  // Metrics
  DOM.feasibilityGrid.innerHTML = `
    <div class="feasibility-metric">
      <div class="feasibility-metric-label">Budget Usage</div>
      <div class="feasibility-metric-value" style="color: var(--accent-${feasibilityStatus === 'feasible' ? 'emerald' : feasibilityStatus === 'tight' ? 'amber' : 'rose'});">
        ${budgetUsagePercent}%
      </div>
    </div>
    <div class="feasibility-metric">
      <div class="feasibility-metric-label">Cost per Person</div>
      <div class="feasibility-metric-value" style="color: var(--accent-sky);">₹${costPerPerson}</div>
    </div>
    <div class="feasibility-metric">
      <div class="feasibility-metric-label">Total Calories</div>
      <div class="feasibility-metric-value" style="color: var(--accent-violet);">${totalCalories}</div>
    </div>
    <div class="feasibility-metric">
      <div class="feasibility-metric-label">${savings >= 0 ? 'You Save' : 'Overspend'}</div>
      <div class="feasibility-metric-value" style="color: var(--accent-${savings >= 0 ? 'emerald' : 'rose'});">₹${Math.abs(savings)}</div>
    </div>
  `;

  // Bar
  setTimeout(() => {
    DOM.feasibilityBarFill.style.width = `${Math.min(budgetUsagePercent, 100)}%`;
    // Color the bar based on status
    if (feasibilityStatus === 'feasible') {
      DOM.feasibilityBarFill.style.background = 'var(--gradient-success)';
    } else if (feasibilityStatus === 'tight') {
      DOM.feasibilityBarFill.style.background = 'var(--gradient-warning)';
    } else {
      DOM.feasibilityBarFill.style.background = 'var(--gradient-danger)';
    }
  }, 300);

  // Tips
  DOM.feasibilityTipsList.innerHTML = tips.map(t => `<li>${t}</li>`).join('');
}

// ─── Utilities ────────────────────────────────────────
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1).replace('-', ' ');
}

function showToast(message, type = 'success') {
  DOM.toast.textContent = message;
  DOM.toast.className = `toast ${type} show`;
  setTimeout(() => {
    DOM.toast.classList.remove('show');
  }, 3000);
}

// ─── Start ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', init);
