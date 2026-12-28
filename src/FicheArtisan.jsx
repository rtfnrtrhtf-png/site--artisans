import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function FicheArtisan() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);
  const [erreur, setErreur] = useState("");
  const [formulaire, setFormulaire] = useState({ nom: "", email: "", objet: "", message: "" });
  const [envoi, setEnvoi] = useState("");

  useEffect(() => {
  fetch(`https://api-artisans-wcba.onrender.com/artisans/${id}`)
    .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setArtisan(data))
      .catch(() => setErreur("Artisan introuvable"));
  }, [id]);

  const modifier = (e) => {
    setFormulaire({ ...formulaire, [e.target.name]: e.target.value });
  };

  const envoyer = async (e) => {
    e.preventDefault();
    setEnvoi("Envoi en cours...");
    try {
     const res = await fetch(`https://api-artisans-wcba.onrender.com/artisans/${id}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formulaire),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.erreur);
      setEnvoi("Message envoyé à l'artisan.");
      setFormulaire({ nom: "", email: "", objet: "", message: "" });
    } catch (err) {
      setEnvoi(`Erreur : ${err.message || "envoi impossible"}`);
    }
  };

  if (erreur) return <div className="container py-4 alert alert-danger">{erreur}</div>;
  if (!artisan) return <div className="container py-4">Chargement...</div>;

  return (
    <div className="container py-4">
      <Link to="/">← Retour à la liste</Link>
      <h1 className="mt-3" style={{ color: "#00497c" }}>{artisan.nom}</h1>

      <div className="row g-4 mt-1">
        <div className="col-12 col-md-5">
          <div className="carte-artisan">
            <img
              src="/images/atelier-martin.jpg"
              alt={artisan.nom}
              className="img-fluid rounded mb-3"
            />
            <p className="carte-note">★ {artisan.note} / 5</p>
            <p className="carte-texte">{artisan.Specialite?.nom_specialite}</p>
            <p className="carte-texte">{artisan.ville}</p>
          </div>
        </div>

        <div className="col-12 col-md-7">
          <h2 className="h4" style={{ color: "#00497c" }}>À propos</h2>
          <p className="carte-texte">{artisan.a_propos}</p>

          <h2 className="h4 mt-4" style={{ color: "#00497c" }}>Contacter l'artisan</h2>
          <form onSubmit={envoyer}>
            <div className="mb-3">
              <label className="form-label">Nom</label>
              <input className="form-control" name="nom" value={formulaire.nom} onChange={modifier} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input className="form-control" type="email" name="email" value={formulaire.email} onChange={modifier} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Objet</label>
              <input className="form-control" name="objet" value={formulaire.objet} onChange={modifier} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea className="form-control" rows="5" name="message" value={formulaire.message} onChange={modifier} required />
            </div>
            <button type="submit" className="btn" style={{ background: "#00497c", color: "#ffffff" }}>
              Envoyer le message
            </button>
            {envoi && <p className="mt-3">{envoi}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}

export default FicheArtisan;