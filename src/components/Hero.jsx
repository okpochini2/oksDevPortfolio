import useTypingEffect from "../hooks/useTypingEffect";
import useScrollEffects from "../hooks/useScrollEffects";
import { roles } from "../data/portfolioData";

function Hero() {
useScrollEffects();

const typedRole = useTypingEffect(roles);

return (
<section className="hero" id="home">
<div className="hero-content reveal">
<div className="hero-label">
<span className="status-dot"></span>
Available for freelancing & Remote works
</div>

<h1>
Hi, I'm <span>Stanley.</span>
</h1>

<div className="hero-role">
I am a{" "}
<span className="typing">
  {typedRole}
</span>
<span className="cursor"></span>
</div>

<p className="hero-description">
I build modern, responsive and user-friendly web
experiences using HTML, CSS, JavaScript and
React.js. I focus on turning ideas into clean
interfaces and practical digital products.
</p>

<div className="hero-buttons">
<a
href="#projects"
className="btn btn-primary"
>
View My Work
</a>

<a
href="#contact"
className="btn btn-secondary"
>
Hire Me
</a>
</div>
</div>

<div className="hero-card reveal">
<div className="hero-card-box">
<div className="hero-code">
<div>
<span className="code-blue">const</span>{" "}
developer = {"{"}
</div>

<div>
&nbsp;&nbsp;name:{" "}
<span className="code-green">
"Stanley"
</span>
,
</div>

<div>
&nbsp;&nbsp;role:{" "}
<span className="code-green">
"Frontend Developer"
</span>
,
</div>

<div>
&nbsp;&nbsp;stack:{" "}
<span className="code-green">
["HTML","CSS","JS","React"]
</span>
</div>

<div>{"};"}</div>
</div>
</div>

<div className="floating-card card-one">
HTML • CSS • JS
</div>

<div className="floating-card card-two">
React.js Developer
</div>
</div>
</section>
);
}

export default Hero;