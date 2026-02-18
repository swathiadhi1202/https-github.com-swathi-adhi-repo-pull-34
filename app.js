// sample data so the page has something to show
const recipes = [
  { name: 'Pancakes', difficulty: 'Easy', time: 20 },
  { name: 'Beef Stew', difficulty: 'Hard', time: 120 },
  { name: 'Grilled Cheese', difficulty: 'Easy', time: 10 },
  { name: 'Lasagna', difficulty: 'Medium', time: 90 },
  { name: 'Salad', difficulty: 'Easy', time: 15 }
];

const filterRecipes = (recipes, filterType) => {
  switch (filterType) {
    case "easy":
      return recipes.filter(r => r.difficulty === "Easy");
    case "medium":
      return recipes.filter(r => r.difficulty === "Medium");
    case "hard":
      return recipes.filter(r => r.difficulty === "Hard");
    case "quick":
      return recipes.filter(r => r.time < 30);
    default:
      return [...recipes]; // All recipes
  }
};

const sortRecipes = (recipes, sortType) => {
  const sorted = [...recipes]; // avoid mutation
  if (sortType === "name") {
    return sorted.sort((a, b) => a.name.localeCompare(b.name));
  }
  if (sortType === "time") {
    return sorted.sort((a, b) => a.time - b.time);
  }
  return sorted;
};

let currentFilter = "all";
let currentSort = null;

const updateDisplay = () => {
  const filtered = filterRecipes(recipes, currentFilter);
  const sorted = sortRecipes(filtered, currentSort);
  renderRecipes(sorted);
};
document.getElementById("allBtn").addEventListener("click", () => {
  currentFilter = "all";
  updateDisplay();
});

document.getElementById("easyBtn").addEventListener("click", () => {
  currentFilter = "easy";
  updateDisplay();
});

document.getElementById("mediumBtn").addEventListener("click", () => {
  currentFilter = "medium";
  updateDisplay();
});

document.getElementById("hardBtn").addEventListener("click", () => {
  currentFilter = "hard";
  updateDisplay();
});

document.getElementById("quickBtn").addEventListener("click", () => {
  currentFilter = "quick";
  updateDisplay();
});

// sorting
const sortNameBtn = document.getElementById("sortNameBtn");
if (sortNameBtn) {
  sortNameBtn.addEventListener("click", () => {
    currentSort = "name";
    updateDisplay();
  });
}
const sortTimeBtn = document.getElementById("sortTimeBtn");
if (sortTimeBtn) {
  sortTimeBtn.addEventListener("click", () => {
    currentSort = "time";
    updateDisplay();
  });
}

// render helper
const renderRecipes = (recipes) => {
  const container = document.getElementById("recipeList");
  container.innerHTML = recipes.map(r => `
    <div class="recipe">
      <h3>${r.name}</h3>
      <p>Difficulty: ${r.difficulty}</p>
      <p>Time: ${r.time} mins</p>
    </div>
  `).join("");
};

// initial render
updateDisplay();