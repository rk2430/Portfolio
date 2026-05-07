function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>

      <div className="project-container">
        <div className="project-card">
          <h3>Brain Tumor Detection</h3>
          <p>Built using U-Net image segmentation model.</p>
        </div>

        <div className="project-card">
          <h3>House Price Prediction</h3>
          <p>Machine learning project for predicting house prices.</p>
        </div>

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>Responsive portfolio website using React JS.</p>
        </div>
      </div>
    </section>
  );
}

export default Projects;