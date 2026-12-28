import { useEffect, useState } from "react";
import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import FicheArtisan from "./FicheArtisan.jsx";
import NotFound from "./NotFound.jsx";
import Footer from "./Footer.jsx";
import PageEnConstruction from "./PageEnConstruction.jsx";
import Categorie from "./Categorie.jsx";

function App() {
  const [artisans, setArtisans] = useState([]);
  const [erreur, setErreur] = useState("");
  const [top, setTop] = useState([]);

  useEffect(() => {
    fetch("https://api-artisans-wcba.onrender.com/artisans")
      .then((res) => {
        if (!res.ok) throw new Error("Réponse invalide");
        return res.json();
      })
      .then((data) => setArtisans(data))
      .catch(() => setErreur("Impossible de charger les artisans"));
  }, []);

  useEffect(() => {
    fetch("https://api-artisans-wcba.onrender.com/artisans/top")
      .then((res) => res.json())
      .then((data) => setTop(data))
      .catch(() => setTop([]));
  }, []);

  const lienStyle = {
    color: "#00497c",
    fontWeight: "bold",
    margin: "0 1rem",
    textDecoration: "none",
  };

  return (
    <>
      <header style={{ background: "#0074c7", padding: "1rem", color: "#ffffff" }}>
        <div className="d-flex justify-content-between align-items-center">
          <Link to="/" style={{ color: "#ffffff", fontWeight: "bold", textDecoration: "none" }}>
            Trouve ton artisan
          </Link>
          <input type="search" placeholder="Rechercher" className="form-control w-auto" />
        </div>
      </header>

      <nav style={{ background: "#f1f8fc", padding: "0.5rem", textAlign: "center" }}>
        <Link to="/categorie/Alimentation" style={lienStyle}>Alimentation</Link>
        <Link to="/categorie/Bâtiment" style={lienStyle}>Bâtiment</Link>
        <Link to="/categorie/Fabrication" style={lienStyle}>Fabrication</Link>
        <Link to="/categorie/Services" style={lienStyle}>Services</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div className="container py-4">
              <h1 className="text-center mb-4" style={{ color: "#00497c" }}>
                Les artisans
              </h1>

              <h2 className="h4 mb-3" style={{ color: "#00497c" }}>Les artisans du mois</h2>
              <div className="row g-4 mb-5">
                {top.map((a) => (
                  <div className="col-12 col-md-4" key={`top-${a.id_artisan}`}>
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

              {erreur && <div className="alert alert-danger">{erreur}</div>}
              <div className="row g-4">
                {artisans.map((a) => (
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
          }
        />
        <Route path="/categorie/:nom" element={<Categorie artisans={artisans} />} />
        <Route path="/mentions-legales" element={<PageEnConstruction titre="Mentions légales" />} />
        <Route path="/donnees-personnelles" element={<PageEnConstruction titre="Données personnelles" />} />
        <Route path="/accessibilite" element={<PageEnConstruction titre="Accessibilité" />} />
        <Route path="/cookies" element={<PageEnConstruction titre="Cookies" />} />
        <Route path="/artisans/:id" element={<FicheArtisan />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;