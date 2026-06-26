/**
 * Shared DOM utility functions for recipe rendering.
 */

/**
 * Creates a DOM element with optional class, text content, and attributes.
 * @param {string} tag - HTML tag name
 * @param {Object} [options]
 * @param {string} [options.className] - CSS class name(s)
 * @param {string} [options.text] - text content
 * @param {Object} [options.attrs] - additional attributes
 * @returns {HTMLElement}
 */
function createElement(tag, options) {
  var el = document.createElement(tag);
  if (!options) return el;
  if (options.className) el.className = options.className;
  if (options.text) el.textContent = options.text;
  if (options.attrs) {
    for (var key in options.attrs) {
      el.setAttribute(key, options.attrs[key]);
    }
  }
  return el;
}

/**
 * Creates a list (ul or ol) from an array of strings.
 * @param {string[]} items - list item texts
 * @param {'ul'|'ol'} [listType='ul'] - list element type
 * @param {string} [className] - optional CSS class for the list
 * @returns {HTMLElement}
 */
function createList(items, listType, className) {
  var list = createElement(listType || 'ul', { className: className });
  items.forEach(function (text) {
    var li = createElement('li', { text: text });
    list.appendChild(li);
  });
  return list;
}

/**
 * Creates a recipe card element for the featured recipes grid.
 * @param {Object} recipe
 * @param {string} recipe.title
 * @param {string} recipe.image
 * @param {string} recipe.description
 * @returns {HTMLElement}
 */
function createRecipeCard(recipe) {
  var card = createElement('div', { className: 'recipe-card' });

  var img = createElement('img', { attrs: { src: recipe.image } });
  card.appendChild(img);

  var title = createElement('h3', { text: recipe.title });
  card.appendChild(title);

  var desc = createElement('p', { text: recipe.description });
  card.appendChild(desc);

  return card;
}

/**
 * Builds the full HTML for an individual recipe detail view.
 * @param {Object} data
 * @param {string} data.title
 * @param {string} data.prepTime
 * @param {string} data.cookTime
 * @param {string} data.totalTime
 * @param {string} data.servingSize
 * @param {string[]} data.ingredients
 * @param {string[]} data.instructions
 * @returns {string} HTML string
 */
function buildRecipeDetailHTML(data) {
  return (
    '<h2>' + data.title + '</h2>' +
    '<div class="recipe-details">' +
      '<p>Preparation Time: ' + data.prepTime + '</p>' +
      '<p>Cook Time: ' + data.cookTime + '</p>' +
      '<p>Total Time: ' + data.totalTime + '</p>' +
      '<p>Serving Size: ' + data.servingSize + '</p>' +
    '</div>' +
    '<div class="recipe-ingredients">' +
      '<h3>Ingredients</h3>' +
      '<ul>' +
        data.ingredients.map(function (i) { return '<li>' + i + '</li>'; }).join('') +
      '</ul>' +
    '</div>' +
    '<div class="recipe-instructions">' +
      '<h3>Instructions</h3>' +
      '<ol>' +
        data.instructions.map(function (i) { return '<li>' + i + '</li>'; }).join('') +
      '</ol>' +
    '</div>' +
    '<button class="print-button" onclick="window.print()">Print Recipe</button>' +
    '<div class="social-media-buttons"></div>'
  );
}

/**
 * Renders a Dhaaba-style recipe item (left text + right image) into a container.
 * @param {Object} recipe
 * @param {string} recipe.name
 * @param {string[]} recipe.ingredients
 * @param {string[]} recipe.steps
 * @param {string} recipe.image
 * @param {boolean} [recipe.hasOverlay]
 * @param {string} [recipe.ingClass] - CSS class for the ingredients list
 * @param {string} [recipe.recipeClass] - CSS class for the recipe steps list
 * @param {HTMLElement} container
 */
function renderDhaabaItem(recipe, container) {
  var section = createElement('section');
  var item = createElement('div', { className: 'item' });

  // Left box
  var leftBox = createElement('div', { className: 'leftBox' });
  leftBox.appendChild(createElement('h2', { text: recipe.name }));

  var ingWrapper = document.createElement('div');
  ingWrapper.appendChild(createElement('h2', { text: 'Ingredients' }));
  ingWrapper.appendChild(createList(recipe.ingredients, 'ul', recipe.ingClass));
  leftBox.appendChild(ingWrapper);

  var recipeWrapper = document.createElement('div');
  recipeWrapper.appendChild(createElement('h2', { text: 'Recipe' }));
  recipeWrapper.appendChild(createList(recipe.steps, 'ol', recipe.recipeClass));
  leftBox.appendChild(recipeWrapper);

  item.appendChild(leftBox);

  // Right box
  var rightBox = createElement('div', { className: 'rightBox' });
  rightBox.appendChild(createElement('img', { attrs: { src: recipe.image } }));

  if (recipe.hasOverlay) {
    var overlay = createElement('div', { className: 'overlay' });
    overlay.appendChild(createElement('span', { text: ' Click here to Buy' }));
    rightBox.appendChild(overlay);
  }

  item.appendChild(rightBox);
  section.appendChild(item);
  container.appendChild(section);
}
