const Footer = () => {
  return (
    <footer
      className="text-center text-lg-start"
      style={{
        background: "linear-gradient(to right, rgb(133, 200, 254), rgb(224, 248, 252))",
        padding: "20px",
        marginTop: "40px",
        borderTop: "1px solid #ccc"
      }}
    >
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <p className="mb-2 mb-md-0" style={{ fontSize: "1rem", color: "#333" }}>
          © {new Date().getFullYear()} Douanes et Impôts Indirects – Tous droits réservés
        </p>

        <div className="d-flex gap-3">
          <a href="#" className="text-decoration-none text-dark">Mentions légales</a>
          <a href="#" className="text-decoration-none text-dark">Politique de confidentialité</a>
          <a href="#" className="text-decoration-none text-dark">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
