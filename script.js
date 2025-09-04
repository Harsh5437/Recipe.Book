// Select elements
const recipeForm = document.getElementById('recipeForm');
const recipesContainer = document.getElementById('recipesContainer');
const searchInput = document.getElementById('searchInput');

// Load recipes from localStorage
let recipes = JSON.parse(localStorage.getItem('recipes')) || [];

// Function to display recipes
function displayRecipes(list) {
  recipesContainer.innerHTML = '';

  if (list.length === 0) {
    recipesContainer.innerHTML = `<p style="text-align:center; color:#777;">No recipes found.</p>`;
    return;
  }

  list.forEach((recipe, index) => {
    const recipeCard = document.createElement('div');
    recipeCard.classList.add('recipe-card');
    recipeCard.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}">
      <div class="recipe-card-content">
        <h3>${recipe.name}</h3>
        <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
        <p><strong>Steps:</strong> ${recipe.steps}</p>
        <button onclick="deleteRecipe(${index})">Delete</button>
      </div>
    `;
    recipesContainer.appendChild(recipeCard);
  });
}

// Add new recipe
recipeForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const newRecipe = {
    name: document.getElementById('name').value.trim(),
    ingredients: document.getElementById('ingredients').value.trim(),
    steps: document.getElementById('steps').value.trim(),
    image: document.getElementById('image').value.trim()
  };

  // Validate inputs
  if (!newRecipe.name || !newRecipe.ingredients || !newRecipe.steps || !newRecipe.image) {
    alert('Please fill in all fields.');
    return;
  }

  recipes.push(newRecipe);
  localStorage.setItem('recipes', JSON.stringify(recipes));
  displayRecipes(recipes);
  recipeForm.reset();
});

// Delete recipe
function deleteRecipe(index) {
  if (confirm('Are you sure you want to delete this recipe?')) {
    recipes.splice(index, 1);
    localStorage.setItem('recipes', JSON.stringify(recipes));
    displayRecipes(recipes);
  }
}

// Search functionality
searchInput.addEventListener('input', function() {
  const query = this.value.toLowerCase();
  const filteredRecipes = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(query) ||
    recipe.ingredients.toLowerCase().includes(query)
  );
  displayRecipes(filteredRecipes);
});

// Initial display
displayRecipes(recipes);
