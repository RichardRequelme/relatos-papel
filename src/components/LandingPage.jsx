function LandingPage() {
  
  return (
    <main style={styles.main} id="inicio">
      <section style={styles.hero}>
        <h2>Historias que nacen del papel</h2>
        <p>
          Un espacio para leer, escribir y compartir relatos breves
          creados por amantes de la literatura.
        </p>
        <button style={styles.button}>Leer relatos</button>
      </section>

      <section style={styles.section} id="relatos">
        <h3>Relatos destacados</h3>
        <p>
          Descubre historias cortas que te acompañarán más tiempo del que imaginas.
        </p>
      </section>

      <section style={styles.section} id="sobre">
        <h3>Sobre el proyecto</h3>
        <p>
          Relatos de Papel es una plataforma creada para dar voz a historias
          simples, humanas y profundas.
        </p>
      </section>
    </main>
  );
}

const styles = {
  main: {
    padding: "2rem",
  },
  hero: {
    textAlign: "center",
    marginBottom: "3rem",
  },
  button: {
    marginTop: "1rem",
    padding: "0.5rem 1.5rem",
    cursor: "pointer",
  },
  section: {
    marginBottom: "2rem",
  },
};

export default LandingPage;