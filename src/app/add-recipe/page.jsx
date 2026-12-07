
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import api from "../../services/api";

const DEFAULT_IMAGE = "https://cdn.dummyjson.com/recipe-images/1.webp";

function App() {
    const router = useRouter();

    const [recipe, setRecipe] = useState({
        name: "",
        cuisine: "",
        difficulty: "Easy",
        image: "",
        ingredients: "",
        instructions: ""
    });

    function handleChange(e) {
        setRecipe({
            ...recipe,
            [e.target.name]: e.target.value
        });
    }

    function handleFileUpload(e) {
        const file = e.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function () {
            setRecipe({
                ...recipe,
                image: reader.result
            });
        };

        reader.readAsDataURL(file);
    }

    function addRecipe(e) {
        e.preventDefault();

        const newRecipe = {
            ...recipe,
            image: recipe.image.trim() || DEFAULT_IMAGE,
            ingredients: recipe.ingredients.split("\n").map((item) => item.trim()).filter((item) => item !== ""),
            instructions: recipe.instructions.split("\n").map((item) => item.trim()).filter((item) => item !== "")
        };

        api.post("/recipes/add", newRecipe)
            .then(() => {
                alert("Recipe added successfully!");
                router.push("/recipes");
            })
            .catch(() => {
                alert("Unable to add recipe");
            });
    }

    return (
        <div className="container my-5">

            <div className="form-container">

                <div className="text-center mb-4">
                    <span className="tag-pill mb-2">Kitchen Journal</span>
                    <h1 className="fw-bold">Add New Recipe</h1>
                </div>

                <form onSubmit={addRecipe}>

                    <label>Recipe Name</label>
                    <input
                        className="form-control mb-3"
                        name="name"
                        placeholder="e.g., Spicy Garlic Butter Pasta"
                        value={recipe.name}
                        onChange={handleChange}
                        required
                    />

                    <div className="row">

                        <div className="col-md-6">
                            <label>Cuisine</label>
                            <input
                                className="form-control mb-3"
                                name="cuisine"
                                placeholder="e.g., Italian"
                                value={recipe.cuisine}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label>Difficulty</label>
                            <select
                                className="form-select mb-3"
                                name="difficulty"
                                value={recipe.difficulty}
                                onChange={handleChange}
                            >
                                <option>Easy</option>
                                <option>Medium</option>
                                <option>Hard</option>
                            </select>
                        </div>

                    </div>

                    <label>Recipe Image (Paste URL or Choose File)</label>
                    <input
                        type="url"
                        className="form-control mb-2"
                        name="image"
                        placeholder="https://example.com/dish.jpg"
                        value={recipe.image.startsWith("data:") ? "" : recipe.image}
                        onChange={handleChange}
                    />

                    <input
                        type="file"
                        accept="image/*"
                        className="form-control mb-3"
                        onChange={handleFileUpload}
                    />

                    {recipe.image && (
                        <div className="mb-3 text-center">
                            <img
                                src={recipe.image}
                                alt="Recipe Preview"
                                className="img-fluid"
                                style={{
                                    maxHeight: "200px",
                                    borderRadius: "16px",
                                    objectFit: "cover"
                                }}
                            />
                        </div>
                    )}

                    <label>Ingredients (one per line)</label>
                    <textarea
                        className="form-control mb-3"
                        name="ingredients"
                        rows="3"
                        placeholder={"Pasta\nOlive Oil\nGarlic, minced"}
                        value={recipe.ingredients}
                        onChange={handleChange}
                        required
                    />

                    <label>Instructions (one step per line)</label>
                    <textarea
                        className="form-control mb-4"
                        name="instructions"
                        rows="5"
                        placeholder={"Boil salted water...\nSaute garlic in olive oil..."}
                        value={recipe.instructions}
                        onChange={handleChange}
                        required
                    />

                    <button className="btn-terracotta w-100 py-3" type="submit">
                        <i className="fas fa-plus"></i>
                        Publish Recipe
                    </button>

                </form>
            </div>
        </div>
    );
}

export default App;
