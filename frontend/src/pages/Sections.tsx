import { useParams } from "react-router-dom";
import useSections from "../hooks/useSections";
import douane from '../assets/douane.jpg';
import { downloadSectionAsPDF } from '../services/pdfService';
import useSearchStore from "../store";

const Sections = () => {
  const { chapitre_id } = useParams();
  const chapitreIdNum = Number(chapitre_id);

  const {data: sections, error, isLoading} = useSections(chapitreIdNum);

  const searchTerm  = useSearchStore(s=>s.searchTerm);
  const filteredSections = sections?.filter(section =>
    section.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <div>Chargement...</div>;
  if (error) return <div>Erreur : {error.message}</div>;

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
            style={{height:'600px', transition: 'all 0.3s ease-in-out',width: '100%' }}
          />
        </div>
      </div>
      <div className="container my-4 p-4 bg-white rounded shadow-sm mx-auto" style={{height:'550px', width: '900px'}}>
        <h5 className="text-dark fw-bold mb-3 text-center">Sections :</h5>
        <br />
        <div>
          {filteredSections?.map((section, index) => (
            <p 
              key={index} 
              className="fs-5 mb-4 text-primary fw-semibold" 
              style={{
                fontSize: "20px",
                lineHeight: "1.4",
                marginBottom: "0.6rem",
                cursor: "pointer",
                transition: "color 0.2s ease",
                padding: "8px",
                borderRadius: "4px",
                }}
                onClick={()=>downloadSectionAsPDF(section,section.id)}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}>
              <strong>Section {index + 1} :</strong> {section.nom}
            </p>
          ))}
        </div>
      </div>    
    </>
  );
};

export default Sections;