
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import api from "../../../services/api";

function App() {
    const { id } = useParams();
    const router = useRouter();

    const [recipe, setRecipe] = useState(null);

    useEffect(() => {
        api.get(`/recipes/${id}`)
            .then((response) => {
                const data = response.data;

                setRecipe({
                    ...data,
                    image: data.image || "",
                    ingredients: data.ingredients.join("\n"),
                    instructions: data.instructions.join("\n")
                });
            })
            .catch(() => {
                alert("Recipe not found");
            });
    }, [id]);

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

    function updateRecipe(e) {
        e.preventDefault();

        const updated = {
            ...recipe,
            ingredients: recipe.ingredients.split("\n").map((item) => item.trim()).filter((item) => item !== ""),
            instructions: recipe.instructions.split("\n").map((item) => item.trim()).filter((item) => item !== "")
        };

        delete updated.id;

        api.put(`/recipes/${id}`, updated)
            .then(() => {
                alert("Recipe updated successfully!");
                router.push(`/recipes/${id}`);
            })
            .catch(() => {
                alert("Unable to update recipe");
            });
    }

    if (!recipe) {
        return (
            <h4 className="text-center text-muted my-5">
                Loading Recipe...
            </h4>
        );
    }

    return (
        <div className="container my-5">

            <div className="form-container">

                <div className="text-center mb-4">
                    <span className="tag-pill mb-2">Edit Mode</span>
                    <h1 className="fw-bold">Update Recipe</h1>
                </div>

                <form onSubmit={updateRecipe}>

                    <label>Recipe Name</label>
                    <input
                        className="form-control mb-3"
                        name="name"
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
                        value={recipe.ingredients}
                        onChange={handleChange}
                        required
                    />

                    <label>Instructions (one step per line)</label>
                    <textarea
                        className="form-control mb-4"
                        name="instructions"
                        rows="5"
                        value={recipe.instructions}
                        onChange={handleChange}
                        required
                    />

                    <div className="d-flex gap-3">

                        <button
                            type="button"
                            className="btn-soft w-50 py-3"
                            onClick={() => router.back()}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="btn-terracotta w-50 py-3"
                        >
                            Save Changes
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
}

export default App;
