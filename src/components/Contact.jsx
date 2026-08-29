function Contact() {
const handleSubmit = (event) => {
event.preventDefault();

const name =
document.getElementById("name").value;

alert(
`Thank you ${name}! Your message form is ready to connect to an email service.`
  );

event.target.reset();
};

return (
<section id="contact">
<div className="section-heading reveal">
<span>CONTACT</span>

<h2>Let's Work Together</h2>

<p>
Have a project, website or frontend task?
Send me a message.
</p>
</div>

<div className="contact-grid">
<div className="contact-info reveal">
<h3>Get In Touch</h3>

<p>
I'm interested in freelance & remote frontend
development, website projects and
opportunities to work with people building
useful products.
</p>

<div className="contact-item">
<strong>Email</strong>

<span>
okpochinistanley21@gmail.com
</span>
</div>

<div className="contact-item">
<strong>Whatsapp</strong>

<span>+2347058162983</span>
<span>+2347039433193</span>
</div>

<div className="contact-item">
<strong>Location</strong>

<span>Nigeria</span>
</div>

<div className="contact-item">
<strong>Specialization</strong>

<span>Frontend Development</span>
</div>

<div className="social-links">
<a
href="https://youtube.com/@okpochinistanley?si=acfcMPkPi4zSNxV0688"
className="project-link"
target="_blank"
rel="noopener noreferrer"
>
YouTube →
</a>

<a
href="https://www.linkedin.com/in/okpochini-stanley-6258952b7"
className="project-link"
target="_blank"
rel="noopener noreferrer"
>
LinkedIn →
</a>

<a
href="https://www.facebook.com/share/1EWnUCgN3R/"
className="project-link"
target="_blank"
rel="noopener noreferrer"
>
Facebook →
</a>
</div>
</div>

<form
className="contact-form reveal"
id="contactForm"
onSubmit={handleSubmit}
>
<h3>Send A Message</h3>

<div className="form-group">
<label htmlFor="name">
Name
</label>

<input
id="name"
type="text"
placeholder="Your name"
required
/>
</div>

<div className="form-group">
<label htmlFor="email">
Email
</label>

<input
id="email"
type="email"
placeholder="Your email"
required
/>
</div>

<div className="form-group">
<label htmlFor="message">
Message
</label>

<textarea
id="message"
placeholder="Tell me about your project..."
required
>
</textarea>
</div>

<button
type="submit"
className="btn btn-primary"
>
Send Message
</button>
</form>
</div>
</section>
);
}

export default Contact;