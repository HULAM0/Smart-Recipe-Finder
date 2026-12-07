
function CategoryFilter({ categories, selected, onSelect }) {
    return (
        <div className="text-center my-5">

            <h2 className="mb-3 fw-bold">
                Explore by Meal Type
            </h2>

            <div className="d-flex flex-wrap justify-content-center">

                <button
                    className={`category-pill ${selected === "" ? "active" : ""}`}
                    onClick={() => onSelect("")}
                >
                    All Meals
                </button>

                {categories.map((category) => (
                    <button
                        key={category}
                        className={`category-pill ${selected === category ? "active" : ""}`}
                        onClick={() => onSelect(category)}
                    >
                        {category}
                    </button>
                ))}

            </div>
        </div>
    );
}

export default CategoryFilter;
