import { Link } from "react-router-dom";
import "../styles/RecipeCard.css";

// RecipCard - fix spacing T-T
const RecipeCard = ({ id, title, image, category }) => {
  return (
    <div className="recipe-card">
      <img src={image} alt={title} className="recipe-img" />
      <h3>{title}</h3>
      <p>{category}</p>
      <Link to={`/recipe/${id}`}>
        <button className="btn">View Recipe</button>
      </Link>
    </div>
  );
};

export default RecipeCard;
