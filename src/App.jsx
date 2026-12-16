import { useEffect, useState } from "react";

function App() {
  const [artisans, setArtisans] = useState([]);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/artisans")
      .then((res) => {
        if (!res.ok) throw new Error("Réponse invalide");
        return res.json();
      })
      .then((data) => setArtisans(data))
      .catch(() => setErreur("Impossible de charger les artisans"));
  }, []);

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4" style={{ color: "#00497c" }}>
        Les artisans
      </h1>
      {erreur && <div className="alert alert-danger">{erreur}</div>}
      <div className="row g-4">
        {artisans.map((a) => (
          <div className="col-12 col-md-6 col-lg-4" key={a.id_artisan}>
            <div className="card h-100" style={{ borderColor: "#0074c7" }}>
              <div className="card-body">
                <h5 style={{ color: "#00497c" }}>{a.nom}</h5>
                <p className="mb-1">★ {a.note} / 5</p>
                <p className="mb-1">{a.Specialite?.nom_specialite}</p>
                <p className="mb-0">{a.ville}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
