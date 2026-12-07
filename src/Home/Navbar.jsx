
import { NavLink } from "react-router-dom";
import { useCart } from "react-use-cart";

function Navbar() {
  const{totalItems} = useCart();
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light p-2">
        <div className="container">
          <NavLink className="navbar-brand" to="/">
            StartBootstrap
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-toggle="collapse"
            data-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav ml-auto align-items-center">
              <li className="nav-item">
                <NavLink className="nav-link" to="/about">
                  About
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/download">
                  Download
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/products">
                  Products
                </NavLink>
              </li>

              <li className="nav-item">
                <button
                  type="button"
                  className="btn btn-primary"
                  data-toggle="modal"
                  data-target="#exampleModal"
                >
                  <i className="fa-solid fa-comment"></i> Send Feedback
                </button>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/Cart">
                  <i class="fa-solid fa-cart-shopping mr-1"></i>{totalItems}
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
