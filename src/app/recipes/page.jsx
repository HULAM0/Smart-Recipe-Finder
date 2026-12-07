
"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

import api from "../../services/api";
import RecipeCard from "../components/RecipeCard";

function RecipesList() {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    const searchParams = useSearchParams();
    const search = searchParams.get("search");

    useEffect(() => {
        setLoading(true);

        let url = "/recipes?limit=0";

        if (search) {
            url = `/recipes/search?q=${encodeURIComponent(search)}&limit=0`;
        }

        api.get(url)
            .then((response) => {
                setRecipes(response.data.recipes);
            })
            .catch(() => {
                alert("Unable to load recipes");
            })
            .finally(() => {
                setLoading(false);
            });

    }, [search]);

    function deleteRecipe(id) {
        if (window.confirm("Are you sure you want to delete this recipe?")) {
            api.delete(`/recipes/${id}`)
                .then(() => {
                    setRecipes(recipes.filter((recipe) => recipe.id !== id));
                    alert("Recipe deleted successfully!");
                })
                .catch(() => alert("Unable to delete recipe"));
        }
    }

    return (
        <div className="container my-5">

            <div className="text-center mb-5">
                <span className="tag-pill mb-2">Full Collection</span>

                <h1 className="fw-bold">
                    {search ? `Results for "${search}"` : "All Recipes"}
                </h1>
            </div>

            {loading ? (
                <h4 className="text-center text-muted my-5">
                    Loading Recipes...
                </h4>
            ) : (
                <div className="row g-4">

                    {recipes.map((recipe) => (
                        <div className="col-md-4" key={recipe.id}>
                            <RecipeCard
                                recipe={recipe}
                                onDelete={deleteRecipe}
                            />
                        </div>
                    ))}

                    {recipes.length === 0 && (
                        <h4 className="text-center text-muted my-5">
                            No Recipes Found
                        </h4>
                    )}

                </div>
            )}

        </div>
    );
}

function App() {
    return (
        <Suspense fallback={
            <h4 className="text-center my-5">Loading Recipes...</h4>
        }>
            <RecipesList />
        </Suspense>
    );
}

export default App;
