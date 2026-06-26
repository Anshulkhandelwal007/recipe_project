// JavaScript code goes here
// You can use JavaScript to fetch data from a database or JSON file to populate the featured recipes

// Example function to load featured recipes (dummy data)
function loadFeaturedRecipes() {
    const featuredRecipesSection = document.getElementById('featured-recipes');
    // Replace this with the actual data from your backend or JSON file
    const featuredRecipesData = [
        { title: 'Recipe 1', image: 'images/recipe1.png', description: 'This is recipe 1.' },
        { title: 'Recipe 2', image: 'images/recipe2.png', description: 'This is recipe 2.' },
        { title: 'Recipe 2', image: 'images/recipe3.png', description: 'This is recipe 3.' },
        { title: 'Recipe 2', image: 'images/recipe4.png', description: 'This is recipe 4.' },
        { title: 'Recipe 2', image: 'images/recipe5.png', description: 'This is recipe 5.' },
        { title: 'Recipe 2', image: 'images/recipe6.png', description: 'This is recipe 6.' },
    ];

    featuredRecipesData.forEach(function (recipe) {
        featuredRecipesSection.appendChild(createRecipeCard(recipe));
    });
}

// Function to display individual recipe page
function displayRecipe(recipeData) {
    const recipeSection = document.getElementById('recipe');
    recipeSection.innerHTML = buildRecipeDetailHTML(recipeData);
}

// Example usage:
document.addEventListener('DOMContentLoaded', function () {
    // Load featured recipes on page load
    loadFeaturedRecipes();

    // Example recipe data for illustration purposes
    const exampleRecipeData = {
        title: 'Example Recipe',
        prepTime: '15 minutes',
        cookTime: '30 minutes',
        totalTime: '45 minutes',
        servingSize: '4 servings',
        ingredients: ['Ingredient 1', 'Ingredient 2', 'Ingredient 3'],
        instructions: ['Step 1', 'Step 2', 'Step 3'],
    };

    // Display example recipe on click (Replace with actual data when integrated with backend)
    const recipeCards = document.querySelectorAll('.recipe-card');
    recipeCards.forEach(function (card) {
        card.addEventListener('click', function () {
            displayRecipe(exampleRecipeData);
        });
    });
});
