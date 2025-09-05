import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/RecipePage.css";

const RecipePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((data) => {
        setRecipe(data.meals ? data.meals[0] : null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading recipe...</p>;
  if (!recipe) return <p>Recipe not found.</p>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    if (recipe[`strIngredient${i}`]) {
      ingredients.push({
        ingredient: recipe[`strIngredient${i}`],
        measure: recipe[`strMeasure${i}`],
      });
    }
  }

  const addToFavorites = () => {
    const savedFavorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    // check if recipe already in favorites
    const alreadyFavorite = savedFavorites.some(
      (fav) => fav.id === recipe.idMeal
    );

    if (!alreadyFavorite) {
      const newFavorite = {
        id: recipe.idMeal,
        name: recipe.strMeal,
        image: recipe.strMealThumb,
        category: recipe.strCategory,
        cookingTime: "N/A", // optional placeholder
        difficulty: "Unknown", // optional placeholder
        rating: 5.0, // optional placeholder
      };

      const updatedFavorites = [...savedFavorites, newFavorite];
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      alert("Added to Favorites ❤️");
      // optional: redirect to favorites page
      // navigate("/favorites");
    } else {
      alert("This recipe is already in your favorites!");
    }
  };

  return (
    <div className="recipe-page">
      <div className="recipe-header">
        <img src={recipe.strMealThumb} alt={recipe.strMeal} />
        <div className="recipe-info">
          <h2>{recipe.strMeal}</h2>
          <p>
            <strong>Category:</strong> {recipe.strCategory} |{" "}
            <strong>Area:</strong> {recipe.strArea}
          </p>
          <button className="fav-btn" onClick={addToFavorites}>
            ❤️ Add to Favorites
          </button>
        </div>
      </div>

      <div className="ingredients">
        <h3>Ingredients</h3>
        <ul>
          {ingredients.map((item, idx) => (
            <li key={idx}>
              {item.ingredient} - {item.measure}
            </li>
          ))}
        </ul>
      </div>

      <div className="instructions">
        <h3>Instructions</h3>
        <p>{recipe.strInstructions}</p>
      </div>

      {recipe.strYoutube && (
        <div className="media">
          <h3>Video Tutorial</h3>
          <iframe
            width="560"
            height="315"
            src={recipe.strYoutube.replace("watch?v=", "embed/")}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}
    </div>
  );
};

export default RecipePage;
