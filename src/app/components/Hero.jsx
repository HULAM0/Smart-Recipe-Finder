
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

function Hero() {
    const [search, setSearch] = useState("");
    const router = useRouter();

    function searchRecipe(e) {
        e.preventDefault();

        if (search.trim() !== "") {
            router.push("/recipes?search=" + encodeURIComponent(search));
        }
    }

    return (
        <div className="hero-section text-center">

            <span className="hero-badge">
                Curated Kitchen Collection
            </span>

            <h1>Discover & Cook Something Extraordinary</h1>

            <p>
                Browse handpicked global dishes, filter by meal type, or save your own signature recipes.
            </p>

            <form onSubmit={searchRecipe} className="search-form">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search pasta, chicken, tacos..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button className="btn-terracotta" type="submit">
                    <i className="fas fa-search"></i>
                    Search
                </button>
            </form>

            <div className="d-flex justify-content-center flex-wrap gap-3">

                <Link href="/recipes" className="btn-soft">
                    Explore All Recipes
                </Link>

                <Link href="/add-recipe" className="btn-terracotta">
                    <i className="fas fa-plus"></i>
                    Create a Recipe
                </Link>

            </div>
        </div>
    );
}

export default Hero;
