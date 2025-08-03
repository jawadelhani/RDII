import douane from "../assets/douane.jpg";
import { useNavigate } from "react-router-dom";
import Titres from "../data/Titles";
import useSearchStore from "../store";

const HomePage = () => {

  const searchTerm  = useSearchStore(s=>s.searchTerm);
  const filteredTitres = Titres.filter(titre =>
  titre.nom.toLowerCase().includes(searchTerm.toLowerCase())
);

  
  const navigate = useNavigate();

  const handleMouseEnter = (e: any): void => {
    const target = e.currentTarget;
    target.style.color = "#0d6efd";
    target.style.textDecoration = "underline";
  };

  const handleMouseLeave = (e: any): void => {
    const target = e.currentTarget;
    target.style.color = "#6c757d";
    target.style.textDecoration = "none";
  };

  return (
    <>
      <div className="container text-center my-4">
        <div className="bg-white rounded shadow-sm p-3 mx-auto">
          <img
            src={douane}
            alt="Bannière Douane"
            className="img-fluid rounded shadow-sm"
            style={{
              height: "600px",
              transition: "all 0.3s ease-in-out",
              width: "100%",
            }}
          />
        </div>
      </div>
      <div
        className="container my-4 p-4 bg-white rounded shadow-sm mx-auto"
        style={{ height: "650px", width: "900px" }}
      >
        <h5 className="text-dark fw-bold mb-3 text-center">TITRES</h5>
        <br></br>
        <div>
          {filteredTitres.map((title, index) => (
            <p
              key={index}
              onClick={() => navigate(`/chapitres/${title.id}`)}
              className="fs-5 mb-4 text-primary fw-semibold "
              style={{
                fontSize: "20px",
                lineHeight: "1.4",
                marginBottom: "0.6rem",
                cursor: "pointer",
                transition: "color 0.2s ease",
                padding: "8px",
                borderRadius: "4px",
              }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <strong>Titre {index + 1} :</strong> {title.nom}
            </p>
          ))}
        </div>
      </div>
    </>
  );
};

export default HomePage;
