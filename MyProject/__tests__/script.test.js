/**
 * @jest-environment jsdom
 */

const {
    defaultFeaturedRecipesData,
    exampleRecipeData,
    createRecipeCard,
    loadFeaturedRecipes,
    generateRecipeHTML,
    displayRecipe,
    attachRecipeCardHandlers,
    initApp,
} = require('../js/script');

function setupDOM() {
    document.body.innerHTML = `
        <section id="featured-recipes"></section>
        <section id="recipe"></section>
    `;
}

const sampleRecipe = {
    title: 'Test Recipe',
    image: 'images/test.png',
    description: 'A test recipe.',
};

const fullRecipeData = {
    title: 'Pasta Carbonara',
    prepTime: '10 minutes',
    cookTime: '20 minutes',
    totalTime: '30 minutes',
    servingSize: '2 servings',
    ingredients: ['Spaghetti', 'Eggs', 'Parmesan'],
    instructions: ['Boil pasta', 'Mix eggs and cheese', 'Combine'],
};

beforeEach(() => {
    setupDOM();
});

// ---------- defaultFeaturedRecipesData ----------

describe('defaultFeaturedRecipesData', () => {
    it('contains 6 recipes', () => {
        expect(defaultFeaturedRecipesData).toHaveLength(6);
    });

    it('each recipe has title, image, and description', () => {
        defaultFeaturedRecipesData.forEach((recipe) => {
            expect(recipe).toHaveProperty('title');
            expect(recipe).toHaveProperty('image');
            expect(recipe).toHaveProperty('description');
        });
    });
});

// ---------- exampleRecipeData ----------

describe('exampleRecipeData', () => {
    it('has all required fields', () => {
        expect(exampleRecipeData).toHaveProperty('title');
        expect(exampleRecipeData).toHaveProperty('prepTime');
        expect(exampleRecipeData).toHaveProperty('cookTime');
        expect(exampleRecipeData).toHaveProperty('totalTime');
        expect(exampleRecipeData).toHaveProperty('servingSize');
        expect(exampleRecipeData).toHaveProperty('ingredients');
        expect(exampleRecipeData).toHaveProperty('instructions');
    });

    it('ingredients and instructions are arrays', () => {
        expect(Array.isArray(exampleRecipeData.ingredients)).toBe(true);
        expect(Array.isArray(exampleRecipeData.instructions)).toBe(true);
    });
});

// ---------- createRecipeCard ----------

describe('createRecipeCard', () => {
    it('returns a div with class recipe-card', () => {
        const card = createRecipeCard(sampleRecipe);
        expect(card.tagName).toBe('DIV');
        expect(card.classList.contains('recipe-card')).toBe(true);
    });

    it('contains an img with the correct src', () => {
        const card = createRecipeCard(sampleRecipe);
        const img = card.querySelector('img');
        expect(img).not.toBeNull();
        expect(img.src).toContain(sampleRecipe.image);
    });

    it('contains an h3 with the recipe title', () => {
        const card = createRecipeCard(sampleRecipe);
        const h3 = card.querySelector('h3');
        expect(h3).not.toBeNull();
        expect(h3.textContent).toBe(sampleRecipe.title);
    });

    it('contains a p with the recipe description', () => {
        const card = createRecipeCard(sampleRecipe);
        const p = card.querySelector('p');
        expect(p).not.toBeNull();
        expect(p.textContent).toBe(sampleRecipe.description);
    });

    it('child order is img, h3, p', () => {
        const card = createRecipeCard(sampleRecipe);
        const children = Array.from(card.children);
        expect(children).toHaveLength(3);
        expect(children[0].tagName).toBe('IMG');
        expect(children[1].tagName).toBe('H3');
        expect(children[2].tagName).toBe('P');
    });
});

// ---------- loadFeaturedRecipes ----------

describe('loadFeaturedRecipes', () => {
    it('appends recipe cards to #featured-recipes using default data', () => {
        loadFeaturedRecipes();
        const section = document.getElementById('featured-recipes');
        expect(section.children).toHaveLength(defaultFeaturedRecipesData.length);
    });

    it('appends recipe cards using custom data', () => {
        const customData = [sampleRecipe, sampleRecipe];
        loadFeaturedRecipes(customData);
        const section = document.getElementById('featured-recipes');
        expect(section.children).toHaveLength(2);
    });

    it('each appended child has class recipe-card', () => {
        loadFeaturedRecipes([sampleRecipe]);
        const section = document.getElementById('featured-recipes');
        Array.from(section.children).forEach((child) => {
            expect(child.classList.contains('recipe-card')).toBe(true);
        });
    });

    it('does not throw when #featured-recipes is missing', () => {
        document.body.innerHTML = '';
        expect(() => loadFeaturedRecipes()).not.toThrow();
    });

    it('accumulates cards on repeated calls', () => {
        loadFeaturedRecipes([sampleRecipe]);
        loadFeaturedRecipes([sampleRecipe]);
        const section = document.getElementById('featured-recipes');
        expect(section.children).toHaveLength(2);
    });
});

// ---------- generateRecipeHTML ----------

describe('generateRecipeHTML', () => {
    it('includes the recipe title in an h2', () => {
        const html = generateRecipeHTML(fullRecipeData);
        expect(html).toContain(`<h2>${fullRecipeData.title}</h2>`);
    });

    it('includes preparation time', () => {
        const html = generateRecipeHTML(fullRecipeData);
        expect(html).toContain(`Preparation Time: ${fullRecipeData.prepTime}`);
    });

    it('includes cook time', () => {
        const html = generateRecipeHTML(fullRecipeData);
        expect(html).toContain(`Cook Time: ${fullRecipeData.cookTime}`);
    });

    it('includes total time', () => {
        const html = generateRecipeHTML(fullRecipeData);
        expect(html).toContain(`Total Time: ${fullRecipeData.totalTime}`);
    });

    it('includes serving size', () => {
        const html = generateRecipeHTML(fullRecipeData);
        expect(html).toContain(`Serving Size: ${fullRecipeData.servingSize}`);
    });

    it('renders all ingredients as li elements', () => {
        const html = generateRecipeHTML(fullRecipeData);
        fullRecipeData.ingredients.forEach((ing) => {
            expect(html).toContain(`<li>${ing}</li>`);
        });
    });

    it('renders all instructions as li elements', () => {
        const html = generateRecipeHTML(fullRecipeData);
        fullRecipeData.instructions.forEach((step) => {
            expect(html).toContain(`<li>${step}</li>`);
        });
    });

    it('includes a print button', () => {
        const html = generateRecipeHTML(fullRecipeData);
        expect(html).toContain('Print Recipe');
        expect(html).toContain('print-button');
    });

    it('includes social-media-buttons container', () => {
        const html = generateRecipeHTML(fullRecipeData);
        expect(html).toContain('social-media-buttons');
    });

    it('handles single ingredient and instruction', () => {
        const minimal = {
            title: 'Simple',
            prepTime: '5 min',
            cookTime: '5 min',
            totalTime: '10 min',
            servingSize: '1',
            ingredients: ['Water'],
            instructions: ['Boil'],
        };
        const html = generateRecipeHTML(minimal);
        expect(html).toContain('<li>Water</li>');
        expect(html).toContain('<li>Boil</li>');
    });
});

// ---------- displayRecipe ----------

describe('displayRecipe', () => {
    it('sets innerHTML of #recipe section', () => {
        displayRecipe(fullRecipeData);
        const section = document.getElementById('recipe');
        expect(section.innerHTML).toContain(fullRecipeData.title);
    });

    it('replaces previous content on repeated calls', () => {
        displayRecipe(fullRecipeData);
        const altData = { ...fullRecipeData, title: 'New Title' };
        displayRecipe(altData);
        const section = document.getElementById('recipe');
        expect(section.innerHTML).toContain('New Title');
        expect(section.innerHTML).not.toContain(fullRecipeData.title);
    });

    it('does not throw when #recipe is missing', () => {
        document.body.innerHTML = '';
        expect(() => displayRecipe(fullRecipeData)).not.toThrow();
    });

    it('renders ingredients list inside the section', () => {
        displayRecipe(fullRecipeData);
        const section = document.getElementById('recipe');
        const items = section.querySelectorAll('.recipe-ingredients li');
        expect(items).toHaveLength(fullRecipeData.ingredients.length);
    });

    it('renders instructions list inside the section', () => {
        displayRecipe(fullRecipeData);
        const section = document.getElementById('recipe');
        const items = section.querySelectorAll('.recipe-instructions li');
        expect(items).toHaveLength(fullRecipeData.instructions.length);
    });
});

// ---------- attachRecipeCardHandlers ----------

describe('attachRecipeCardHandlers', () => {
    it('attaches click handlers that call displayRecipe', () => {
        loadFeaturedRecipes([sampleRecipe]);
        attachRecipeCardHandlers(fullRecipeData);

        const card = document.querySelector('.recipe-card');
        card.click();

        const section = document.getElementById('recipe');
        expect(section.innerHTML).toContain(fullRecipeData.title);
    });

    it('uses exampleRecipeData when no argument is provided', () => {
        loadFeaturedRecipes([sampleRecipe]);
        attachRecipeCardHandlers();

        const card = document.querySelector('.recipe-card');
        card.click();

        const section = document.getElementById('recipe');
        expect(section.innerHTML).toContain(exampleRecipeData.title);
    });

    it('attaches handlers to all cards', () => {
        loadFeaturedRecipes([sampleRecipe, sampleRecipe, sampleRecipe]);
        attachRecipeCardHandlers(fullRecipeData);

        const cards = document.querySelectorAll('.recipe-card');
        cards.forEach((card) => {
            card.click();
            const section = document.getElementById('recipe');
            expect(section.innerHTML).toContain(fullRecipeData.title);
        });
    });

    it('does nothing when there are no recipe cards', () => {
        expect(() => attachRecipeCardHandlers(fullRecipeData)).not.toThrow();
    });
});

// ---------- initApp ----------

describe('initApp', () => {
    it('loads featured recipes and attaches handlers', () => {
        initApp();

        const section = document.getElementById('featured-recipes');
        expect(section.children.length).toBe(defaultFeaturedRecipesData.length);

        const card = section.querySelector('.recipe-card');
        card.click();

        const recipeSection = document.getElementById('recipe');
        expect(recipeSection.innerHTML).toContain(exampleRecipeData.title);
    });
});
