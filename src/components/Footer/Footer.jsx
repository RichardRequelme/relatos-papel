import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__text">© {new Date().getFullYear()} <span className="footer__highlight">Relatos de Papel</span></p>
      <p className="footer__text">Actividad 1</p>
    </footer>
  );
}

export default Footer;