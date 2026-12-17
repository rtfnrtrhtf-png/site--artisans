function Footer() {
  const lienStyle = { color: "#00497c", fontWeight: "bold", margin: "0 0.5rem", textDecoration: "none" };
  return (
    <footer style={{ background: "#f1f8fc", borderTop: "4px solid #cd2c2e", textAlign: "center", padding: "1.5rem", marginTop: "2rem" }}>
      <div>
        <a href="/mentions-legales" style={lienStyle}>Mentions légales</a>
        <a href="/donnees-personnelles" style={lienStyle}>Données personnelles</a>
        <a href="/accessibilite" style={lienStyle}>Accessibilité</a>
        <a href="/cookies" style={lienStyle}>Cookies</a>
      </div>
      <p className="mt-3 mb-0" style={{ color: "#384050" }}>
        101 cours Charlemagne, CS 20033, 69269 Lyon CEDEX 02, France<br />
        +33 (0)4 26 73 40 00
      </p>
    </footer>
  );
}

export default Footer;