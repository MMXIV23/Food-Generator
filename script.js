const meals = [
    {
        name: "Classic Margherita Pizza",
        ingredients: ["Pizza dough", "Tomato sauce", "Fresh mozzarella", "Basil leaves", "Olive oil"],
        description: "A simple yet delicious Italian classic with a thin, crispy crust and fresh toppings."
    },
    {
        name: "Creamy Avocado Pasta",
        ingredients: ["Spaghetti", "Ripe avocados", "Garlic", "Lemon juice", "Cherry tomatoes", "Parmesan cheese"],
        description: "A quick and healthy vegetarian pasta dish with a rich, buttery avocado sauce."
    },
    {
        name: "Spicy Chickpea Curry",
        ingredients: ["Chickpeas", "Coconut milk", "Onion", "Ginger", "Turmeric", "Spinach", "Basmati rice"],
        description: "A hearty and warming vegan curry packed with protein and vibrant spices."
    },
    {
        name: "Grilled Chicken Caesar Salad",
        ingredients: ["Chicken breast", "Romaine lettuce", "Croutons", "Caesar dressing", "Parmesan cheese"],
        description: "A fresh and crunchy salad featuring perfectly grilled chicken and a savory dressing."
    },
    {
        name: "Beef & Broccoli Stir-Fry",
        ingredients: ["Flank steak", "Broccoli florets", "Soy sauce", "Sesame oil", "Ginger", "Garlic", "White rice"],
        description: "A classic savory stir-fry that's better and faster than takeout."
    },
    {
        name: "Sweet Potato & Black Bean Tacos",
        ingredients: ["Corn tortillas", "Roasted sweet potatoes", "Black beans", "Avocado", "Lime", "Cilantro"],
        description: "Flavorful vegetarian tacos with a perfect balance of sweetness and spice."
    },
    {
        name: "Lemon Herb Baked Salmon",
        ingredients: ["Salmon fillets", "Fresh dill", "Lemon slices", "Asparagus", "Quinoa"],
        description: "An elegant and light dinner option that's rich in omega-3s and full of fresh herbs."
    }
];

const generateBtn = document.getElementById('generate-btn');
const mealDisplay = document.getElementById('meal-display');

function generateRandomMeal() {
    // Add a small fade-out effect
    mealDisplay.style.opacity = '0.5';
    
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * meals.length);
        const meal = meals[randomIndex];

        renderMeal(meal);
        
        // Fade back in
        mealDisplay.style.opacity = '1';
    }, 150);
}

function renderMeal(meal) {
    const ingredientsList = meal.ingredients.map(ing => `<li>${ing}</li>`).join('');
    
    mealDisplay.innerHTML = `
        <h2>${meal.name}</h2>
        
        <h3>Ingredients</h3>
        <ul>
            ${ingredientsList}
        </ul>
        
        <h3>Description</h3>
        <p class="description">${meal.description}</p>
    `;
}

generateBtn.addEventListener('click', generateRandomMeal);
