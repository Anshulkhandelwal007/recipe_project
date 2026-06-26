// Recipe data — single source of truth instead of 6 copy-pasted HTML blocks
var dhaabaRecipes = [
    {
        name: 'Gulam Jamun',
        ingredients: ['Sugar', 'bread', 'Oil'],
        steps: [
            'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque, nesciunt.',
            'Lorem ipsum dolor sit.',
            'Lorem ipsum, dolor sit amet consectetur adipisicing elit.',
            'Lorem ipsum dolor sit amet, consectetur adipisicing.'
        ],
        image: 'bread-gulab-jamun-recipe.jpg',
        hasOverlay: true,
        ingClass: 'ingBox',
        recipeClass: 'recipeBox'
    },
    {
        name: 'Barfi Jamun',
        ingredients: ['Sugar', 'bread', 'Oil'],
        steps: [
            'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque, nesciunt.',
            'Lorem ipsum dolor sit.',
            'Lorem ipsum, dolor sit amet consectetur adipisicing elit.',
            'Lorem ipsum dolor sit amet, consectetur adipisicing.'
        ],
        image: 'Magaz-5-of-5-2-960x1440.jpg',
        hasOverlay: false
    }
];

document.addEventListener('DOMContentLoaded', function () {
    var container = document.querySelector('.contentBox');

    // Render the two recipe types 3 times each (alternating), matching original layout
    for (var i = 0; i < 3; i++) {
        dhaabaRecipes.forEach(function (recipe) {
            renderDhaabaItem(recipe, container);
        });
    }
});
