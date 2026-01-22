import "./App.css";

function App() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand mb-0 h1">
            🏠 HomeEstate
          </span>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="bg-light text-center py-5">
        <h1>Find Your Dream Home</h1>
        <p className="text-muted">
          Modern houses with premium facilities
        </p>
        <button className="btn btn-primary">
          Explore Now
        </button>
      </div>

      {/* HOUSE CARDS */}
      <div className="container py-5">
        <h3 className="text-center mb-4">
          Available Houses
        </h3>

        <div className="row g-4">

          {/* HOUSE 1 */}
          <div className="col-md-4">
            <div className="card shadow h-100 text-center">
              <img
                src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
                className="card-img-top"
                alt="House"
              />
              <div className="card-body">
                <span className="badge bg-success">New</span>
                <h5 className="card-title mt-2">House No. 1</h5>
                <p className="text-muted">Price: ₹45 Lakhs</p>
                <button className="btn btn-outline-primary">View Details</button>
              </div>
            </div>
          </div>

          {/* HOUSE 2 */}
          <div className="col-md-4">
            <div className="card shadow h-100 text-center">
              <img
                src="https://images.unsplash.com/photo-1570129477492-45c003edd2be"
                className="card-img-top"
                alt="House"
              />
              <div className="card-body">
                <span className="badge bg-warning text-dark">Luxury</span>
                <h5 className="card-title mt-2">House No. 2</h5>
                <p className="text-muted">Price: ₹60 Lakhs</p>
                <button className="btn btn-outline-primary">View Details</button>
              </div>
            </div>
          </div>

          {/* HOUSE 3 */}
          <div className="col-md-4">
            <div className="card shadow h-100 text-center">
              <img
                src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae"
                className="card-img-top"
                alt="House"
              />
              <div className="card-body">
                <span className="badge bg-primary">Popular</span>
                <h5 className="card-title mt-2">House No. 3</h5>
                <p className="text-muted">Price: ₹52 Lakhs</p>
                <button className="btn btn-outline-primary">View Details</button>
              </div>
            </div>
          </div>

         {/* HOUSE 4 */}
<div className="col-md-4">
  <div className="card shadow h-100 text-center">
    <img
      src="https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6"
      className="card-img-top"
      alt="House"
    />
    <div className="card-body">
      <span className="badge bg-danger">Premium</span>
      <h5 className="card-title mt-2">House No. 4</h5>
      <p className="text-muted">Price: ₹70 Lakhs</p>
      <button className="btn btn-outline-primary">View Details</button>
    </div>
  </div>
</div>


          {/* HOUSE 5 */}
          <div className="col-md-4">
            <div className="card shadow h-100 text-center">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                className="card-img-top"
                alt="House"
              />
              <div className="card-body">
                <span className="badge bg-info text-dark">Budget</span>
                <h5 className="card-title mt-2">House No. 5</h5>
                <p className="text-muted">Price: ₹38 Lakhs</p>
                <button className="btn btn-outline-primary">View Details</button>
              </div>
            </div>
          </div>

          {/* HOUSE 6 */}
          <div className="col-md-4">
            <div className="card shadow h-100 text-center">
              <img
                src="https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83"
                className="card-img-top"
                alt="House"
              />
              <div className="card-body">
                <span className="badge bg-secondary">Family</span>
                <h5 className="card-title mt-2">House No. 6</h5>
                <p className="text-muted">Price: ₹48 Lakhs</p>
                <button className="btn btn-outline-primary">View Details</button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-dark text-white text-center py-3">
        Karan || 23BAI70697
      </footer>
    </>
  );
}

export default App;
