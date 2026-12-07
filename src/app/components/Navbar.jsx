
import Link from "next/link";

function Navbar() {
    return (
        <nav className="custom-navbar">
            <div className="container d-flex flex-wrap align-items-center justify-content-between gap-2">

                <Link className="brand-logo" href="/">
                    <span className="brand-icon">
                        <i className="fas fa-utensils"></i>
                    </span>
                    <span>Recipe Finder</span>
                </Link>

                <div className="d-flex align-items-center gap-1 gap-sm-2 nav-actions">

                    <Link href="/" className="nav-link-custom">
                        Home
                    </Link>

                    <Link href="/recipes" className="nav-link-custom">
                        Recipes
                    </Link>

                    <Link href="/add-recipe" className="btn-terracotta nav-add-btn">
                        <i className="fas fa-plus"></i>
                        <span>Add Recipe</span>
                    </Link>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
