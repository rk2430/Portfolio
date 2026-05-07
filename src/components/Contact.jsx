function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <form className="contact-form">
        <input type="text" placeholder="Enter Name" />
        <input type="email" placeholder="Enter Email" />
        <textarea placeholder="Enter Message"></textarea>

        <button type="submit">Send</button>
      </form>
    </section>
  );
}

export default Contact;