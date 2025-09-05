import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import "../styles/HomePage.css";

const HomePage = () => {
  const [recipes, setRecipes] = useState([]);
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [randomRecipe, setRandomRecipe] = useState(null);
  const [loadingRandom, setLoadingRandom] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const categories = [
    {
      name: "Breakfast",
      emoji: "🥐",
      color: "#ff6b6b",
      searchTerm: "breakfast",
    },
    { name: "Chicken", emoji: "🍗", color: "#4ecdc4", searchTerm: "chicken" },
    { name: "Dessert", emoji: "🍰", color: "#45b7d1", searchTerm: "dessert" },
    { name: "Pasta", emoji: "🍝", color: "#f9ca24", searchTerm: "pasta" },
    { name: "Seafood", emoji: "🦐", color: "#f0932b", searchTerm: "seafood" },
    {
      name: "Vegetarian",
      emoji: "🥗",
      color: "#eb4d4b",
      searchTerm: "vegetarian",
    },
  ];

  const fetchRecipesByLetter = useCallback(async (letter) => {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
    );
    const data = await response.json();
    return data.meals || [];
  }, []);

  const fetchRandomRecipe = useCallback(async () => {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/random.php"
    );
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
  }, []);

  const fetchRecipesByCategory = useCallback(async (category) => {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    const data = await response.json();
    return data.meals || [];
  }, []);

  useEffect(() => {
    const loadInitialRecipes = async () => {
      try {
        setError(null);

        const letters = "abcdefghijklmnopqrstuvwxyz";
        const randomLetter =
          letters[Math.floor(Math.random() * letters.length)];

        const [recipesData, randomRecipeData] = await Promise.all([
          fetchRecipesByLetter(randomLetter),
          fetchRandomRecipe(),
        ]);

        if (recipesData.length > 0) {
          setRecipes(recipesData.slice(0, 8));
          setFeaturedRecipes(recipesData.slice(0, 6));
        }

        if (randomRecipeData) {
          setRandomRecipe(randomRecipeData);
        }
      } catch (err) {
        setError("Failed to load recipes. Please try again.");
        console.error("Error loading recipes:", err);
      } finally {
        setLoading(false);
      }
    };

    loadInitialRecipes();
  }, [fetchRecipesByLetter, fetchRandomRecipe]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleCategoryClick = async (category) => {
    try {
      setLoading(true);
      const categoryRecipes = await fetchRecipesByCategory(category.name);
      if (categoryRecipes.length > 0) {
        setRecipes(categoryRecipes.slice(0, 8));
        setFeaturedRecipes(categoryRecipes.slice(0, 3));
      }
    } catch (err) {
      setError("Failed to load category recipes.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateRandom = async () => {
    try {
      setLoadingRandom(true);
      const newRandomRecipe = await fetchRandomRecipe();
      if (newRandomRecipe) {
        setRandomRecipe(newRandomRecipe);
      }
    } catch (err) {
      setError("Failed to generate random recipe.");
    } finally {
      setLoadingRandom(false);
    }
  };

  const handleRefresh = async () => {
    setLoading(true);
    const letters = "abcdefghijklmnopqrstuvwxyz";
    const randomLetter = letters[Math.floor(Math.random() * letters.length)];

    try {
      const recipesData = await fetchRecipesByLetter(randomLetter);
      if (recipesData.length > 0) {
        setRecipes(recipesData.slice(0, 8));
        setFeaturedRecipes(recipesData.slice(0, 3));
      }
      setError(null);
    } catch (err) {
      setError("Failed to refresh recipes.");
    } finally {
      setLoading(false);
    }
  };

  const LoadingSpinner = () => (
    <div className="loading">
      <div className="loading-spinner"></div>
      <p>Loading delicious recipes...</p>
    </div>
  );

  const ErrorMessage = () => (
    <div className="error-message">
      <p>{error}</p>
      <button onClick={handleRefresh} className="retry-button">
        Try Again
      </button>
    </div>
  );

  return (
    <div className="home">
      {}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="title-what">WHAT</span>
              <span className="title-to">TO</span>
              <span className="title-cook">COOK?</span>
            </h1>
            <p className="hero-subtitle">
              Turn your fridge into a feast. Discover amazing recipes from
              ingredients you already have!
            </p>
          </div>

          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-container">
              <input
                type="text"
                placeholder="what should i cook today?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-button">
                search
              </button>
            </div>
          </form>
        </div>
      </section>

      {}
      {error && <ErrorMessage />}

      {}
      <section className="categories">
        <h2 className="section-subtitle">Browse by Category</h2>
        <div className="categories-grid">
          {categories.map((category, index) => (
            <button
              key={category.name}
              className="category-card"
              style={{
                "--category-color": category.color,
                "--delay": `${index * 0.1}s`,
              }}
              onClick={() => handleCategoryClick(category)}
              disabled={loading}
            >
              <span className="category-emoji">{category.emoji}</span>
              <span className="category-name">{category.name}</span>
            </button>
          ))}
        </div>
      </section>

      {}
      {featuredRecipes.length > 0 && (
        <section className="featured">
          <h2 className="section-title">Featured Meals</h2>
          <div className="featured-grid">
            {featuredRecipes.map((recipe, index) => (
              <div
                key={recipe.idMeal}
                className="featured-card"
                style={{ "--card-delay": `${index * 0.2}s` }}
                onClick={() => navigate(`/recipe/${recipe.idMeal}`)}
              >
                <div className="featured-image">
                  <img
                    src={recipe.strMealThumb}
                    alt={recipe.strMeal}
                    loading="lazy"
                  />
                  <div className="featured-overlay">
                    <span className="view-recipe">View Recipe</span>
                  </div>
                </div>
                <div className="featured-content">
                  <h3>{recipe.strMeal}</h3>
                  <span className="featured-category">
                    {recipe.strCategory}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {}
      <section className="about">
        <div className="about-container">
          <div className="about-image">
            <div className="fridge-illustration">
              <div className="fridge-content">
                <div className="fridge-shelf">🥬🥕🍅</div>
                <div className="fridge-shelf">🥛🧀🍳</div>
                <div className="fridge-shelf">🍎🥖🫐</div>
              </div>
            </div>
          </div>
          <div className="about-text">
            <h2>What to Cook?</h2>
            <p>
              What To Cook helps you make meals from the ingredients you already
              have using recipes from MealDB API.
            </p>
            <p>We want to make cooking easy, fun, and resuorceful!</p>
            <button className="cta-button" onClick={() => navigate("/search")}>
              Start Cooking
            </button>
          </div>
        </div>
      </section>

      {}
      <section className="generator">
        <div className="generator-container">
          <h2>Generate Random Recipe</h2>
          <div className="generator-content">
            <div className="generator-image">
              {randomRecipe ? (
                <div className="recipe-image-container">
                  <img
                    src={randomRecipe.strMealThumb}
                    alt={randomRecipe.strMeal}
                    className="recipe-image"
                  />
                  <div className="image-overlay">
                    <div className="recipe-category">
                      {randomRecipe.strCategory}
                    </div>
                    <div className="recipe-area">📍 {randomRecipe.strArea}</div>
                  </div>
                </div>
              ) : (
                <div className="fridge-illustration">
                  <div className="fridge-content">
                    <div className="fridge-shelf">🥒🍊🥨</div>
                    <div className="fridge-shelf">🥤🍯🧄</div>
                    <div className="fridge-shelf">🥦🍋🥔</div>
                  </div>
                  <div className="fridge-question">
                    <span className="question-mark">❓</span>
                    <p>What's cooking today?</p>
                  </div>
                </div>
              )}
              {loadingRandom && (
                <div className="loading-overlay">
                  <div className="loading-spinner-small"></div>
                  <p>Finding your perfect recipe...</p>
                </div>
              )}
            </div>
            <div className="generator-info">
              {randomRecipe ? (
                <div className="recipe-preview">
                  <h3 className="recipe-title">
                    Recipe: {randomRecipe.strMeal}
                  </h3>
                  <div className="recipe-meta">
                    <span className="meta-item">
                      <span className="meta-icon">🍽️</span>
                      {randomRecipe.strCategory}
                    </span>
                    <span className="meta-item">
                      <span className="meta-icon">🌍</span>
                      {randomRecipe.strArea}
                    </span>
                  </div>
                  {randomRecipe.strTags && (
                    <div className="recipe-tags">
                      {randomRecipe.strTags
                        .split(",")
                        .slice(0, 3)
                        .map((tag, index) => (
                          <span key={index} className="tag">
                            #{tag.trim()}
                          </span>
                        ))}
                    </div>
                  )}
                  <p className="recipe-description">
                    Discover this amazing {randomRecipe.strArea} dish and learn
                    how to make it step by step!
                  </p>
                  <div className="recipe-actions">
                    <button
                      className="view-full-recipe primary"
                      onClick={() => navigate(`/recipe/${randomRecipe.idMeal}`)}
                    >
                      <span className="btn-icon">👀</span>
                      View Full Recipe
                    </button>
                    {randomRecipe.strYoutube && (
                      <button
                        className="watch-video secondary"
                        onClick={() =>
                          window.open(randomRecipe.strYoutube, "_blank")
                        }
                      >
                        <span className="btn-icon">▶️</span>
                        Watch Video
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="recipe-preview empty">
                  <h3 className="empty-title">Ready to discover?</h3>
                  <p className="empty-description">
                    Click the button below to get a random recipe suggestion!
                    Each click brings you a new culinary adventure from around
                    the world.
                  </p>
                  <div className="discovery-stats">
                    <div className="stat">
                      <span className="stat-number">1000+</span>
                      <span className="stat-label">Recipes</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">25+</span>
                      <span className="stat-label">Countries</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">∞</span>
                      <span className="stat-label">Surprises</span>
                    </div>
                  </div>
                </div>
              )}
              <button
                className={`generate-button ${
                  randomRecipe ? "has-recipe" : ""
                }`}
                onClick={handleGenerateRandom}
                disabled={loadingRandom}
              >
                <span className="btn-icon">
                  {loadingRandom ? "🔄" : randomRecipe ? "🎲" : "🎰"}
                </span>
                {loadingRandom
                  ? "Generating..."
                  : randomRecipe
                  ? "Try Another Recipe"
                  : "Generate Random Recipe"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
