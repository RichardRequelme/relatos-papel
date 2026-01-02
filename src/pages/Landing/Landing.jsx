import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import "./Landing.css";

function Landing() {
  const navigate = useNavigate();
  const timerRef = useRef();

  // Reiniciar timer si hay interacción
  const resetTimer = () => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => navigate("/home"), 5000);
  };

  useEffect(() => {
    // Inicia el timer al montar
    timerRef.current = setTimeout(() => navigate("/home"), 5000);

    // Escucha cualquier interacción
    window.addEventListener("keydown", resetTimer);
    window.addEventListener("click", resetTimer);

    return () => {
      clearTimeout(timerRef.current);
      window.removeEventListener("keydown", resetTimer);
      window.removeEventListener("click", resetTimer);
    };
  }, [navigate]);

  return (
    <div className="page page--fade-in">
      <main className="landing">
        {/* Hero */}
        <section className="landing__hero">
          <h1
            className="landing__hero-title"
            onClick={() => navigate("/")}
          >
            Historias que nacen del papel
          </h1>
          <p className="landing__hero-subtitle">
            Lee, escribe y descubre relatos únicos.
          </p>
          <button
            className="landing__enter-btn"
            onClick={() => navigate("/home")}
          >
            Explorar libros
          </button>
        </section>

        {/* Secciones informativas, sin botones */}
        <section className="landing__info">
          <div className="landing__info-block">
            <h3 className="landing__info-title">Sumérgete en historias</h3>
            <p className="landing__info-desc">
              Descubre relatos fascinantes de autores nuevos y clásicos.
            </p>
          </div>

          <div className="landing__info-block">
            <h3 className="landing__info-title">Comunidad de escritores</h3>
            <p className="landing__info-desc">
              Comparte tus relatos y recibe comentarios de otros lectores.
            </p>
          </div>

          <div className="landing__info-block">
            <h3 className="landing__info-title">Explora géneros diversos</h3>
            <p className="landing__info-desc">
              Desde ficción, poesía, misterio hasta fantasía y más.
            </p>
          </div>

          <div className="landing__info-block">
            <h3 className="landing__info-title">Aprende y crece</h3>
            <p className="landing__info-desc">
              Mejora tu escritura con tips, guías y la inspiración de otros autores.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Landing;
