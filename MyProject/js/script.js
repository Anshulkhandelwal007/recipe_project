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

    featuredRecipesData.forEach((recipe) => {
        const recipeCard = document.createElement('div');
        recipeCard.classList.add('recipe-card');

        const recipeImage = document.createElement('img');
        recipeImage.src = recipe.image;
        recipeCard.appendChild(recipeImage);

        const recipeTitle = document.createElement('h3');
        recipeTitle.textContent = recipe.title;
        recipeCard.appendChild(recipeTitle);

        const recipeDescription = document.createElement('p');
        recipeDescription.textContent = recipe.description;
        recipeCard.appendChild(recipeDescription);

        featuredRecipesSection.appendChild(recipeCard);
    });
}

// Function to display individual recipe page
function displayRecipe(recipeData) {
    const recipeSection = document.getElementById('recipe');
    recipeSection.textContent = '';

    const title = document.createElement('h2');
    title.textContent = recipeData.title;
    recipeSection.appendChild(title);

    const details = document.createElement('div');
    details.className = 'recipe-details';
    ['Preparation Time', 'Cook Time', 'Total Time', 'Serving Size'].forEach((label, i) => {
        const p = document.createElement('p');
        p.textContent = label + ': ' + [recipeData.prepTime, recipeData.cookTime, recipeData.totalTime, recipeData.servingSize][i];
        details.appendChild(p);
    });
    recipeSection.appendChild(details);

    const ingredientsDiv = document.createElement('div');
    ingredientsDiv.className = 'recipe-ingredients';
    const ingredientsHeading = document.createElement('h3');
    ingredientsHeading.textContent = 'Ingredients';
    ingredientsDiv.appendChild(ingredientsHeading);
    const ingredientsList = document.createElement('ul');
    recipeData.ingredients.forEach(ingredient => {
        const li = document.createElement('li');
        li.textContent = ingredient;
        ingredientsList.appendChild(li);
    });
    ingredientsDiv.appendChild(ingredientsList);
    recipeSection.appendChild(ingredientsDiv);

    const instructionsDiv = document.createElement('div');
    instructionsDiv.className = 'recipe-instructions';
    const instructionsHeading = document.createElement('h3');
    instructionsHeading.textContent = 'Instructions';
    instructionsDiv.appendChild(instructionsHeading);
    const instructionsList = document.createElement('ol');
    recipeData.instructions.forEach(instruction => {
        const li = document.createElement('li');
        li.textContent = instruction;
        instructionsList.appendChild(li);
    });
    instructionsDiv.appendChild(instructionsList);
    recipeSection.appendChild(instructionsDiv);

    const printButton = document.createElement('button');
    printButton.className = 'print-button';
    printButton.textContent = 'Print Recipe';
    printButton.addEventListener('click', () => window.print());
    recipeSection.appendChild(printButton);

    const socialDiv = document.createElement('div');
    socialDiv.className = 'social-media-buttons';
    recipeSection.appendChild(socialDiv);
}

// Example usage:
document.addEventListener('DOMContentLoaded', () => {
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
    recipeCards.forEach(card => {
        card.addEventListener('click', () => {
            displayRecipe(exampleRecipeData);
        });
    });
});
