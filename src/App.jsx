import { useState, useEffect } from "react";

function App() {
  const [recipes, setRecipes] = useState([
    {
      id: 1,
      name: "Spaghetti Carbonara",
      cuisine: "Italian",
      difficulty: "Medium",
      cookTime: 30,
      rating: 0,
      ingredients: ["pasta", "eggs", "bacon", "parmesan"],
    },
    {
      id: 2,
      name: "Chicken Tikka Masala",
      cuisine: "Indian",
      difficulty: "Hard",
      cookTime: 45,
      rating: 0,
      ingredients: ["chicken", "yogurt", "tomatoes", "spices"],
    },
    {
      id: 3,
      name: "Caesar Salad",
      cuisine: "American",
      difficulty: "Easy",
      cookTime: 15,
      rating: 0,
      ingredients: ["lettuce", "croutons", "parmesan", "dressing"],
    },
    {
      id: 4,
      name: "Beef Tacos",
      cuisine: "Mexican",
      difficulty: "Easy",
      cookTime: 20,
      rating: 0,
      ingredients: ["beef", "tortillas", "cheese", "salsa"],
    },
    {
      id: 5,
      name: "Pad Thai",
      cuisine: "Thai",
      difficulty: "Medium",
      cookTime: 25,
      rating: 0,
      ingredients: ["noodles", "shrimp", "peanuts", "lime"],
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [maxCookTime, setMaxCookTime] = useState(60);

  useEffect(() => {
    console.log("Recipes updated:", recipes);
  }, []);

  const handleRating = (id, newRating) => {
    const updatedRecipes = recipes.map((recipe) => {
      if (recipe.id === id) {
        recipe.rating = newRating;
      }
      return recipe;
    });
    setRecipes(updatedRecipes);
  };

  const getFilteredRecipes = () => {
    let filtered = recipes;

    if (searchTerm) {
      filtered = filtered.filter(
        (recipe) =>
          recipe.name.includes(searchTerm) ||
          recipe.ingredients.some((ing) => ing.includes(searchTerm))
      );
    }

    if (selectedCuisine !== "all") {
      filtered = filtered.filter(
        (recipe) => recipe.cuisine === selectedCuisine
      );
    }

    if (selectedDifficulty !== "all") {
      filtered = filtered.filter(
        (recipe) => recipe.difficulty === selectedDifficulty
      );
    }

    filtered = filtered.filter((recipe) => recipe.cookTime <= maxCookTime);

    if (sortBy === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "cookTime") {
      filtered.sort((a, b) => a.cookTime - b.cookTime);
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  };

  const filteredRecipes = getFilteredRecipes();
  const cuisines = [...new Set(recipes.map((r) => r.cuisine))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Recipe Finder
        </h1>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search recipes or ingredients..."
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cuisine
              </label>
              <select
                value={selectedCuisine}
                onChange={(e) => setSelectedCuisine(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Cuisines</option>
                {cuisines.map((cuisine) => (
                  <option key={cuisine} value={cuisine}>
                    {cuisine}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="name">Name</option>
                <option value="cookTime">Cook Time</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Cook Time: {maxCookTime} minutes
            </label>
            <input
              type="range"
              min="10"
              max="60"
              value={maxCookTime}
              onChange={(e) => setMaxCookTime(e.target.value)}
              className="w-full"
            />
          </div>
        </div>

        <div className="text-gray-600 mb-4">
          Showing {filteredRecipes.length} recipe(s)
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {recipe.name}
                </h3>

                <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                  <span className="bg-orange-100 px-2 py-1 rounded">
                    {recipe.cuisine}
                  </span>
                  <span className="bg-blue-100 px-2 py-1 rounded">
                    {recipe.difficulty}
                  </span>
                  <span>⏱️ {recipe.cookTime}min</span>
                </div>

                <div className="mb-3">
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    Ingredients:
                  </p>
                  <p className="text-sm text-gray-600">
                    {recipe.ingredients.join(", ")}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">
                    Rate:
                  </span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => handleRating(recipe.id, star)}
                      className="text-2xl focus:outline-none"
                    >
                      {star <= recipe.rating ? "⭐" : "☆"}
                    </button>
                  ))}
                  <span className="text-sm text-gray-600 ml-2">
                    ({recipe.rating}/5)
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No recipes found matching your criteria
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
