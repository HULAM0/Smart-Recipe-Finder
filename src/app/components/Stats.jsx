
function Stats({ total, average }) {
    return (
        <div className="row my-5 g-4">

            <div className="col-md-6">
                <div className="stats-card">
                    <div className="stats-icon-box">
                        <i className="fas fa-book-open"></i>
                    </div>

                    <div>
                        <h2>{total}</h2>
                        <p>Curated Recipes Available</p>
                    </div>
                </div>
            </div>

            <div className="col-md-6">
                <div className="stats-card">
                    <div className="stats-icon-box">
                        <i className="fas fa-star"></i>
                    </div>

                    <div>
                        <h2>{average} / 5.0</h2>
                        <p>Community Average Rating</p>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Stats;
