function About() {
return (
<section id="about">
<div className="section-heading reveal">
<span>ABOUT ME</span>

<h2>Who I Am</h2>

<p>
A frontend developer passionate about creating
useful and professional digital experiences.
</p>
</div>

<div className="about-grid">
<div className="about-photo-wrapper reveal">
<img
src="/Photo.png"
alt="Okpochini Stanley Femi"
className="about-photo"
loading="lazy"
/>
</div>

<div className="about-content reveal">
<h3>
I build interfaces that people enjoy using.
</h3>

<p>
I'm a frontend developer focused on building
responsive websites and interactive user
interfaces with modern web technologies.
</p>

<p>
My main technologies include HTML, CSS,
JavaScript and React.js. I enjoy taking an idea
from concept to a functional and polished
website.
</p>

<p>
I'm continuously improving my development
skills, learning modern techniques and building
real-world projects that solve problems.
</p>

<div className="about-facts">
<div className="fact">
<strong>4+</strong>
<span>Core Technologies</span>
</div>

<div className="fact">
<strong>100%</strong>
<span>Responsive Focus</span>
</div>

<div className="fact">
<strong>∞</strong>
<span>Learning Mindset</span>
</div>
</div>
</div>
</div>
</section>
);
}

export default About;