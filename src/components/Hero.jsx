import img from '../assets/Rajesh.jpg';
function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <img src={img} alt="Rajesh" height="150" width="150" className="profile-img" />
        <h1>Hello, I'm Rajesh Kondeti</h1>

        <p>
          React Developer | Python Programmer | Machine Learning Enthusiast
        </p>

        <a href="#contact" className="btn">
          Contact Me
        </a>
      </div>
    </section>
  );
}

export default Hero;