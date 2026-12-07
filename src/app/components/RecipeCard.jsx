
import Link from "next/link";

const FALLBACK_IMAGE = "https://cdn.dummyjson.com/recipe-images/1.webp";

function RecipeCard({ recipe, onDelete }) {
    return (
        <div className="recipe-card h-100 d-flex flex-column">

            <div className="recipe-img-wrapper">
                <img
                    src={recipe.image || FALLBACK_IMAGE}
                    alt={recipe.name}
                    onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                />

                <span className="rating-badge">
                    <i className="fas fa-star text-warning me-1"></i>
                    {recipe.rating || "New"}
                </span>
            </div>

            <div className="p-4 d-flex flex-column flex-grow-1">

                <div className="d-flex flex-wrap gap-2 mb-2">
                    <span className="tag-pill">{recipe.cuisine}</span>
                    <span className="tag-pill-neutral">{recipe.difficulty}</span>
                </div>

                <h5 className="fw-bold mb-3" style={{ fontSize: "1.15rem" }}>
                    {recipe.name}
                </h5>

                <div className="mt-auto d-flex gap-2 pt-2">

                    <Link
                        href={`/recipes/${recipe.id}`}
                        className="card-action-btn btn-view"
                    >
                        View Recipe
                    </Link>

                    <Link
                        href={`/update-recipe/${recipe.id}`}
                        className="card-action-btn btn-edit"
                        title="Edit Recipe"
                    >
                        <i className="fas fa-pen"></i>
                    </Link>

                    <button
                        className="card-action-btn btn-delete"
                        onClick={() => onDelete(recipe.id)}
                        title="Delete Recipe"
                    >
                        <i className="fas fa-trash"></i>
                    </button>

                </div>
            </div>
        </div>
    );
}

export default RecipeCard;
