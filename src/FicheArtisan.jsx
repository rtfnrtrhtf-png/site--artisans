import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function FicheArtisan() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    fetch(`http://localhost:3000/artisans/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setArtisan(data))
      .catch(() => setErreur("Artisan introuvable"));
  }, [id]);

  if (erreur) return <div className="container py-4 alert alert-danger">{erreur}</div>;
  if (!artisan) return <div className="container py-4">Chargement...</div>;

  return (
    <div className="container py-4">
      <Link to="/">← Retour à la liste</Link>
      <h1 className="mt-3" style={{ color: "#00497c" }}>{artisan.nom}</h1>
      <p className="carte-note">★ {artisan.note} / 5</p>
      <p className="carte-texte">{artisan.Specialite?.nom_specialite}</p>
      <p className="carte-texte">{artisan.ville}</p>
      <p className="carte-texte">{artisan.a_propos}</p>
    </div>
  );
}

export default FicheArtisan;