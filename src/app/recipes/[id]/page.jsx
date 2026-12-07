
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import api from "../../../services/api";

function App() {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);

    useEffect(() => {
        api.get(`/recipes/${id}`)
            .then((response) => {
                setRecipe(response.data);
            })
            .catch(() => {
                alert("Recipe not found");
            });
    }, [id]);

    if (!recipe) {
        return (
            <h4 className="text-center text-muted my-5">
                Loading Recipe...
            </h4>
        );
    }

    return (
        <div className="container my-5">

            <div className="details-card" style={{ maxWidth: "920px" }}>

                <div className="mb-4">
                    <Link href="/recipes" className="btn-soft">
                        <i className="fas fa-arrow-left"></i>
                        Back to Recipes
                    </Link>
                </div>

                <div className="row g-4 align-items-center">

                    <div className="col-md-5">
                        <img
                            src={recipe.image}
                            alt={recipe.name}
                            className="img-fluid w-100"
                            style={{
                                borderRadius: "20px",
                                objectFit: "cover",
                                maxHeight: "340px"
                            }}
                        />
                    </div>

                    <div className="col-md-7">

                        <div className="d-flex flex-wrap gap-2 mb-3">
                            <span className="tag-pill">{recipe.cuisine}</span>
                            <span className="tag-pill-neutral">{recipe.difficulty}</span>

                            {recipe.rating > 4.5 ? (
                                <span className="tag-pill" style={{ background: "#E6F4EA", color: "#1E7E34" }}>
                                    ★ Highly Recommended
                                </span>
                            ) : (
                                <span className="tag-pill-neutral">
                                    Standard Recipe
                                </span>
                            )}
                        </div>

                        <h1 className="fw-bold mb-3">{recipe.name}</h1>

                        <p className="fw-semibold mb-4">
                            <i className="fas fa-star text-warning me-1"></i>
                            {recipe.rating} Rating
                        </p>

                        <div className="row g-2">

                            <div className="col-4">
                                <div className="meta-box text-center">
                                    <small className="text-muted d-block">Prep Time</small>
                                    <strong>{recipe.prepTimeMinutes} min</strong>
                                </div>
                            </div>

                            <div className="col-4">
                                <div className="meta-box text-center">
                                    <small className="text-muted d-block">Cook Time</small>
                                    <strong>{recipe.cookTimeMinutes} min</strong>
                                </div>
                            </div>

                            <div className="col-4">
                                <div className="meta-box text-center">
                                    <small className="text-muted d-block">Servings</small>
                                    <strong>{recipe.servings} ppl</strong>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                <hr className="my-5" style={{ borderColor: "#EAE3D9" }} />

                <div className="row g-5">

                    <div className="col-md-5">
                        <h3 className="fw-bold mb-3">Ingredients</h3>

                        <ul className="list-unstyled">
                            {recipe.ingredients.map((item, index) => (
                                <li
                                    key={index}
                                    className="py-2 border-bottom d-flex align-items-center gap-2"
                                    style={{ borderColor: "#EAE3D9" }}
                                >
                                    <i className="fas fa-check-circle" style={{ color: "#C85A32" }}></i>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-md-7">
                        <h3 className="fw-bold mb-3">Instructions</h3>

                        <ol className="ps-3">
                            {recipe.instructions.map((item, index) => (
                                <li key={index} className="mb-3 ps-2" style={{ lineHeight: "1.7" }}>
                                    {item}
                                </li>
                            ))}
                        </ol>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default App;
