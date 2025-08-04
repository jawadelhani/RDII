import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import useSearchStore from "../store";

const Header = () => {
  const [inputValue, setInputValue] = useState('');
  const { setSearchTerm } = useSearchStore();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearchTerm(inputValue.trim());
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav
      className="navbar bg-body-tertiary"
      style={{
        padding: "10px",
        background: "linear-gradient(to right,rgb(133, 200, 254),rgb(224, 248, 252))"
      }}
    >
      <div className="container-fluid">
        <div className="d-flex align-items-center">
          <img
            src={logo}
            alt="Logo"
            style={{
              height: "90px",
              marginRight: "40px",
              width: "60px",
              marginLeft: "10px"
            }}
          />
          <p className="mb-0" style={{ fontSize: "1.5rem", width: "500px" }}>
            Portail de la Réglementation des Douanes et Impôts Indirects
          </p>
        </div>

        <div
          className="dropdown ms-auto me-1"
          style={{
            width: "200px",
            transition: "all duration-700 ease-in-out",
            transform: "translateY(0)"
          }}
        >
          <button
            className="btn btn-secondary dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Sites spécifiques
          </button>
          <ul className="dropdown-menu">
            <li>
              <a className="dropdown-item" href="#">
                Cadre de normes SAFE
              </a>
            </li>
            <li>
              <a className="dropdown-item" href="#">
                Statut d'Opérateur économique Agréé
              </a>
            </li>
            <li>
              <a className="dropdown-item" href="#">
                Histoire de la douane
              </a>
            </li>
          </ul>
        </div>

        <form className="d-flex me-3" role="search" onSubmit={handleSubmit}>
          <input
            onChange={(e) => setInputValue(e.target.value)}
            className="form-control me-2"
            style={{ width: "350px" }}
            type="search"
            placeholder="Search"
            aria-label="Search"
          />
          <button className="btn btn-outline-success w-50" type="submit">
            Search
          </button>
        </form>

        {/* 🔓 Logout Button */}
        <button onClick={handleLogout} className="btn btn-outline-danger">
          Déconnexion
        </button>
      </div>
    </nav>
  );
};

export default Header;
