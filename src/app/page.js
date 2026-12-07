
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import api from "../services/api";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import CategoryFilter from "./components/CategoryFilter";
import RecipeCard from "./components/RecipeCard";

function App() {
    const [recipes, setRecipes] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selected, setSelected] = useState("");
    const [average, setAverage] = useState(0);

    const router = useRouter();

    useEffect(() => {
        api.get("/recipes?limit=0")
            .then((response) => {
                const data = response.data.recipes;

                setRecipes(data);

                let total = 0;

                data.forEach((recipe) => {
                    total += recipe.rating;
                });

                if (data.length > 0) {
                    setAverage((total / data.length).toFixed(1));
                }

                const meals = data.flatMap((recipe) => recipe.mealType || []);
                setCategories([...new Set(meals)]);
            })
            .catch(() => {
                alert("Unable to load recipes");
            });
    }, []);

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

    const featured = [...recipes]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);

    let filtered = featured;

    if (selected !== "") {
        filtered = recipes.filter((recipe) =>
            recipe.mealType && recipe.mealType.includes(selected)
        );
    }

    return (
        <main className="container pb-5">
            <Hero />

            <Stats total={recipes.length} average={average} />

            <CategoryFilter
                categories={categories}
                selected={selected}
                onSelect={setSelected}
            />

            <div className="d-flex align-items-center justify-content-between mb-4">
                <h2 className="fw-bold m-0">
                    {selected ? `${selected} Recipes` : "Featured Favorites"}
                </h2>

                <span className="text-muted fw-semibold">
                    Showing {filtered.length} recipes
                </span>
            </div>

            <div className="row g-4">
                {filtered.map((recipe) => (
                    <div className="col-md-4" key={recipe.id}>
                        <RecipeCard
                            recipe={recipe}
                            onDelete={deleteRecipe}
                        />
                    </div>
                ))}
            </div>

            <div className="text-center mt-5">
                <button
                    className="btn-terracotta px-5 py-3"
                    onClick={() => router.push("/recipes")}
                >
                    Browse Full Cookbook
                    <i className="fas fa-arrow-right"></i>
                </button>
            </div>
        </main>
    );
}

export default App;
