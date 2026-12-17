import { useParams, Link } from "react-router-dom";

function Categorie({ artisans }) {
  const { nom } = useParams();

  const filtres = artisans.filter(
    (a) => a.Specialite?.Categorie?.nom_categorie === nom
  );

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4" style={{ color: "#00497c" }}>
        {nom}
      </h1>
      {filtres.length === 0 && <p className="text-center">Aucun artisan dans cette catégorie.</p>}
      <div className="row g-4">
        {filtres.map((a) => (
          <div className="col-12 col-md-6 col-lg-4" key={a.id_artisan}>
            <Link to={`/artisans/${a.id_artisan}`} style={{ textDecoration: "none" }}>
              <div className="carte-artisan">
                <h5 className="carte-nom">{a.nom}</h5>
                <p className="carte-note">★ {a.note} / 5</p>
                <p className="carte-texte">{a.Specialite?.nom_specialite}</p>
                <p className="carte-texte">{a.ville}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categorie;