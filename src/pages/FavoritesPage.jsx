import React, { useState, useEffect } from "react";
import "../styles/FavoritesPage.css";

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  useEffect(() => {
    const savedFavorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );
    setFavorites(savedFavorites);
  }, []);

  const removeFavorite = (id) => {
    const updatedFavorites = favorites.filter((recipe) => recipe.id !== id);
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  const filteredFavorites = favorites.filter((recipe) => {
    const matchesSearch = recipe.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "all" || recipe.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { value: "all", label: "All Recipes", emoji: "🍽️" },
    { value: "main", label: "Main Dishes", emoji: "🍖" },
    { value: "dessert", label: "Desserts", emoji: "🍰" },
    { value: "salad", label: "Salads", emoji: "🥗" },
    { value: "appetizer", label: "Appetizers", emoji: "🥪" },
  ];

  return (
    <div className="favorites-page">
      {}
      <div className="animated-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>

      {}
      <div className="favorites-hero">
        <div className="hero-content">
          <h1 className="favorites-title">
            <span className="title-my">My</span>
            <span className="title-favorite">Favorite</span>
            <span className="title-recipes">Recipes</span>
          </h1>
          <p className="favorites-subtitle">
            Your personal collection of culinary masterpieces ✨
          </p>

          {}
          <div className="controls-section">
            <div className="search-container">
              <input
                type="text"
                className="search-input"
                placeholder="Search your favorites..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="search-icon">🔍</span>
            </div>

            <div className="filter-container">
              {categories.map((category, index) => (
                <button
                  key={category.value}
                  className={`filter-btn ${
                    filterCategory === category.value ? "active" : ""
                  }`}
                  onClick={() => setFilterCategory(category.value)}
                  style={{ "--delay": `${index * 0.1}s` }}
                >
                  <span className="filter-emoji">{category.emoji}</span>
                  <span className="filter-label">{category.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {}
      <div className="favorites-content">
        {filteredFavorites.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💔</div>
            <h3 className="empty-title">
              {favorites.length === 0
                ? "No favorites yet!"
                : "No recipes match your search"}
            </h3>
            <p className="empty-message">
              {favorites.length === 0
                ? "Start exploring and save recipes that make your heart sing! 🎵"
                : "Try adjusting your search or filter to find what you're looking for"}
            </p>
            {favorites.length === 0 && (
              <button className="explore-btn">Explore Recipes</button>
            )}
          </div>
        ) : (
          <>
            <div className="results-header">
              <h3 className="results-count">
                Found {filteredFavorites.length} delicious{" "}
                {filteredFavorites.length === 1 ? "recipe" : "recipes"}
              </h3>
            </div>

            <div className="favorites-grid">
              {filteredFavorites.map((recipe, index) => (
                <div
                  key={recipe.id}
                  className="favorite-card"
                  style={{ "--delay": `${index * 0.1}s` }}
                >
                  <div className="card-header">
                    <div className="difficulty-badge">{recipe.difficulty}</div>
                    <div className="rating">
                      <span className="star">⭐</span>
                      <span className="rating-value">{recipe.rating}</span>
                    </div>
                  </div>

                  <div className="card-image-container">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="card-image"
                    />
                    <div className="image-overlay">
                      <div className="overlay-content">
                        <span className="cooking-time">
                          ⏱️ {recipe.cookingTime}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="card-content">
                    <h3 className="recipe-title">{recipe.name}</h3>
                    <div className="card-actions">
                      <button className="view-btn">
                        <span className="btn-icon">👀</span>
                        View Recipe
                      </button>
                      <button
                        className="remove-btn"
                        onClick={() => removeFavorite(recipe.id)}
                      >
                        <span className="btn-icon">💔</span>
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="card-glow"></div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
