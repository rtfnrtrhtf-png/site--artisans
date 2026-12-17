import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container py-5 text-center">
      <img src="/favicon.svg" alt="Personnage du site" width="120" />
      <h1 className="mt-4" style={{ color: "#00497c" }}>Page non trouvée</h1>
      <p style={{ color: "#384050" }}>La page que vous avez demandée n'existe pas.</p>
      <Link to="/">Retour à l'accueil</Link>
    </div>
  );
}

export default NotFound;
