// JavaScript code goes here
// You can use JavaScript to fetch data from a database or JSON file to populate the featured recipes

function showError(container, message) {
    const errorEl = document.createElement('p');
    errorEl.className = 'error-message';
    errorEl.style.color = '#c0392b';
    errorEl.style.padding = '1rem';
    errorEl.style.textAlign = 'center';
    errorEl.textContent = message;
    container.appendChild(errorEl);
}

// Example function to load featured recipes (dummy data)
function loadFeaturedRecipes() {
    const featuredRecipesSection = document.getElementById('featured-recipes');
    if (!featuredRecipesSection) {
        console.error('loadFeaturedRecipes: #featured-recipes element not found');
        return;
    }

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
        if (!recipe || !recipe.title) {
            console.warn('loadFeaturedRecipes: skipping invalid recipe entry', recipe);
            return;
        }

        const recipeCard = document.createElement('div');
        recipeCard.classList.add('recipe-card');

        const recipeImage = document.createElement('img');
        recipeImage.src = recipe.image;
        recipeImage.alt = recipe.title;
        recipeImage.onerror = function () {
            this.onerror = null;
            this.alt = 'Image not available';
            this.style.display = 'none';
            const placeholder = document.createElement('p');
            placeholder.textContent = 'Image not available';
            placeholder.style.color = '#999';
            placeholder.style.padding = '1rem';
            placeholder.style.textAlign = 'center';
            recipeCard.insertBefore(placeholder, recipeCard.firstChild);
        };
        recipeCard.appendChild(recipeImage);

        const recipeTitle = document.createElement('h3');
        recipeTitle.textContent = recipe.title;
        recipeCard.appendChild(recipeTitle);

        const recipeDescription = document.createElement('p');
        recipeDescription.textContent = recipe.description || '';
        recipeCard.appendChild(recipeDescription);

        featuredRecipesSection.appendChild(recipeCard);
    });
}

// Function to display individual recipe page
function displayRecipe(recipeData) {
    const recipeSection = document.getElementById('recipe');
    if (!recipeSection) {
        console.error('displayRecipe: #recipe element not found');
        return;
    }

    if (!recipeData || typeof recipeData !== 'object') {
        console.error('displayRecipe: invalid recipeData', recipeData);
        showError(recipeSection, 'Unable to load recipe — invalid data.');
        return;
    }

    if (!Array.isArray(recipeData.ingredients)) {
        console.error('displayRecipe: recipeData.ingredients is not an array', recipeData.ingredients);
        showError(recipeSection, 'Unable to load recipe — missing ingredients.');
        return;
    }

    if (!Array.isArray(recipeData.instructions)) {
        console.error('displayRecipe: recipeData.instructions is not an array', recipeData.instructions);
        showError(recipeSection, 'Unable to load recipe — missing instructions.');
        return;
    }

    // Replace this with the actual recipe data from your backend or JSON file
    const title = recipeData.title || 'Untitled Recipe';
    const prepTime = recipeData.prepTime || 'N/A';
    const cookTime = recipeData.cookTime || 'N/A';
    const totalTime = recipeData.totalTime || 'N/A';
    const servingSize = recipeData.servingSize || 'N/A';

    const recipeHTML = `
        <h2>${title}</h2>
        <div class="recipe-details">
            <p>Preparation Time: ${prepTime}</p>
            <p>Cook Time: ${cookTime}</p>
            <p>Total Time: ${totalTime}</p>
            <p>Serving Size: ${servingSize}</p>
        </div>
        <div class="recipe-ingredients">
            <h3>Ingredients</h3>
            <ul>
                ${recipeData.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
            </ul>
        </div>
        <div class="recipe-instructions">
            <h3>Instructions</h3>
            <ol>
                ${recipeData.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
            </ol>
        </div>
        <button class="print-button" onclick="window.print()">Print Recipe</button>
        <div class="social-media-buttons">
            <!-- Add social media sharing buttons here -->
        </div>
    `;

    recipeSection.innerHTML = recipeHTML;
}

// Example usage:
document.addEventListener('DOMContentLoaded', () => {
    try {
        // Load featured recipes on page load
        loadFeaturedRecipes();
    } catch (err) {
        console.error('Failed to load featured recipes:', err);
        var container = document.getElementById('featured-recipes');
        if (container) {
            showError(container, 'Something went wrong while loading recipes. Please try refreshing the page.');
        }
    }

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
            try {
                displayRecipe(exampleRecipeData);
            } catch (err) {
                console.error('Failed to display recipe:', err);
                var recipeSection = document.getElementById('recipe');
                if (recipeSection) {
                    showError(recipeSection, 'Something went wrong while displaying the recipe. Please try again.');
                }
            }
        });
    });
});
