import { Link } from "react-router-dom";

function PageEnConstruction({ titre }) {
  return (
    <div className="container py-5 text-center">
      <h1 style={{ color: "#00497c" }}>{titre}</h1>
      <p style={{ color: "#384050" }}>Page en construction</p>
      <Link to="/">Retour à l'accueil</Link>
    </div>
  );
}

export default PageEnConstruction;