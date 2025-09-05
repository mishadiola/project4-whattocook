import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import "../styles/SearchPage.css";

function SearchPage() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const quickSearches = [
    { name: "Chicken", emoji: "🍗", query: "chicken" },
    { name: "Pasta", emoji: "🍝", query: "pasta" },
    { name: "Dessert", emoji: "🍰", query: "dessert" },
    { name: "Vegetarian", emoji: "🥗", query: "vegetarian" },
    { name: "Beef", emoji: "🥩", query: "beef" },
    { name: "Seafood", emoji: "🦐", query: "seafood" },
    { name: "Pizza", emoji: "🍕", query: "pizza" },
    { name: "Soup", emoji: "🍲", query: "soup" },
  ];

  const filterOptions = [
    { value: "all", label: "All Recipes", color: "#667eea" },
    { value: "Breakfast", label: "Breakfast", color: "#ff6b6b" },
    { value: "Lunch", label: "Main Course", color: "#4ecdc4" },
    { value: "Dessert", label: "Dessert", color: "#f9ca24" },
    { value: "Side", label: "Side Dish", color: "#f0932b" },
    { value: "Starter", label: "Starter", color: "#eb4d4b" },
  ];

  const sortOptions = [
    { value: "name", label: "Name A-Z" },
    { value: "nameDesc", label: "Name Z-A" },
    { value: "category", label: "Category" },
  ];

  const popularSuggestions = [
    "chicken curry",
    "chocolate cake",
    "spaghetti carbonara",
    "beef stew",
    "caesar salad",
    "fish tacos",
    "apple pie",
    "fried rice",
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem("searchHistory");
    if (savedHistory) {
      setSearchHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(() => {
    const urlQuery = searchParams.get("query");
    if (urlQuery && urlQuery !== query) {
      setQuery(urlQuery);
      performSearch(urlQuery);
    }
  }, [searchParams]);

  const saveToHistory = useCallback(
    (searchTerm) => {
      const newHistory = [
        searchTerm,
        ...searchHistory.filter((term) => term !== searchTerm),
      ].slice(0, 10);
      setSearchHistory(newHistory);
      localStorage.setItem("searchHistory", JSON.stringify(newHistory));
    },
    [searchHistory]
  );

  const performSearch = useCallback(
    async (searchTerm) => {
      if (!searchTerm.trim()) return;

      setLoading(true);
      setError(null);
      setSuggestions([]);

      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm.trim()}`
        );
        const data = await res.json();

        if (data.meals) {
          setRecipes(data.meals);
          saveToHistory(searchTerm.trim());
        } else {
          setRecipes([]);
          setError(
            `No recipes found for "${searchTerm}". Try different keywords or browse our suggestions below.`
          );
        }
      } catch (err) {
        setError(
          "Something went wrong. Please check your connection and try again."
        );
        console.error("Search error:", err);
      } finally {
        setLoading(false);
      }
    },
    [saveToHistory]
  );

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setSearchParams({ query: query.trim() });
    await performSearch(query.trim());
  };

  const handleQuickSearch = (searchTerm) => {
    setQuery(searchTerm);
    setSearchParams({ query: searchTerm });
    performSearch(searchTerm);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length >= 2) {
      const filteredSuggestions = popularSuggestions
        .filter(
          (suggestion) =>
            suggestion.toLowerCase().includes(value.toLowerCase()) &&
            suggestion !== value
        )
        .slice(0, 5);
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }
  };

  const filteredRecipes = recipes.filter((recipe) => {
    if (activeFilter === "all") return true;
    return recipe.strCategory === activeFilter;
  });

  const sortedRecipes = [...filteredRecipes].sort((a, b) => {
    switch (sortBy) {
      case "nameDesc":
        return b.strMeal.localeCompare(a.strMeal);
      case "category":
        return a.strCategory.localeCompare(b.strCategory);
      default:
        return a.strMeal.localeCompare(b.strMeal);
    }
  });

  const clearSearch = () => {
    setQuery("");
    setRecipes([]);
    setError(null);
    setSuggestions([]);
    setSearchParams({});
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem("searchHistory");
  };

  return (
    <div className="search-page">
      {}
      <section className="search-hero">
        <div className="search-hero-content">
          <h1 className="search-title">
            <span className="search-emoji">🔍</span>
            Search Recipes
          </h1>
          <p className="search-subtitle">
            Discover thousands of delicious recipes from around the world
          </p>

          {}
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input-container">
              <input
                type="text"
                placeholder="Search for recipes, ingredients, or cuisines..."
                value={query}
                onChange={handleInputChange}
                className="search-input"
                autoComplete="off"
              />

              {}
              {suggestions.length > 0 && (
                <div className="suggestions-dropdown">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      type="button"
                      className="suggestion-item"
                      onClick={() => handleQuickSearch(suggestion)}
                    >
                      <span className="suggestion-icon">🔍</span>
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              <div className="search-buttons">
                {query && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="clear-button"
                    title="Clear search"
                  >
                    ✕
                  </button>
                )}
                <button
                  type="submit"
                  className="search-button"
                  disabled={!query.trim()}
                >
                  Search
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {}
      <section className="quick-search">
        <h2 className="section-title">Quick Search</h2>
        <div className="quick-search-grid">
          {quickSearches.map((item, index) => (
            <button
              key={item.query}
              className="quick-search-card"
              onClick={() => handleQuickSearch(item.query)}
              style={{ "--delay": `${index * 0.1}s` }}
            >
              <span className="quick-search-emoji">{item.emoji}</span>
              <span className="quick-search-name">{item.name}</span>
            </button>
          ))}
        </div>
      </section>

      {}
      {searchHistory.length > 0 &&
        !loading &&
        recipes.length === 0 &&
        !error && (
          <section className="search-history">
            <div className="history-header">
              <h3 className="history-title">Recent Searches</h3>
              <button onClick={clearHistory} className="clear-history-btn">
                Clear History
              </button>
            </div>
            <div className="history-tags">
              {searchHistory.map((term, index) => (
                <button
                  key={index}
                  className="history-tag"
                  onClick={() => handleQuickSearch(term)}
                >
                  {term}
                </button>
              ))}
            </div>
          </section>
        )}

      {}
      {loading && (
        <div className="loading-section">
          <div className="loading-spinner"></div>
          <p className="loading-text">Searching for delicious recipes...</p>
        </div>
      )}

      {}
      {error && (
        <div className="error-section">
          <div className="error-icon">😔</div>
          <p className="error-text">{error}</p>
          <div className="error-suggestions">
            <p>Try searching for:</p>
            <div className="suggestion-chips">
              {popularSuggestions.slice(0, 4).map((suggestion, index) => (
                <button
                  key={index}
                  className="suggestion-chip"
                  onClick={() => handleQuickSearch(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {}
      {recipes.length > 0 && (
        <section className="results-section">
          {}
          <div className="results-header">
            <div className="results-info">
              <h2 className="results-title">
                Search Results for "{searchParams.get("query") || query}"
              </h2>
              <p className="results-count">
                {sortedRecipes.length} recipe
                {sortedRecipes.length !== 1 ? "s" : ""} found
              </p>
            </div>

            {}
            <div className="results-controls">
              <div className="filter-group">
                <label className="control-label">Filter by:</label>
                <select
                  value={activeFilter}
                  onChange={(e) => setActiveFilter(e.target.value)}
                  className="filter-select"
                >
                  {filterOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sort-group">
                <label className="control-label">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {}
          <div className="recipes-grid">
            {sortedRecipes.map((meal, index) => (
              <div
                key={meal.idMeal}
                className="recipe-card-wrapper"
                style={{ "--recipe-delay": `${index * 0.1}s` }}
              >
                <RecipeCard
                  id={meal.idMeal}
                  title={meal.strMeal}
                  image={meal.strMealThumb}
                  category={meal.strCategory}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default SearchPage;
