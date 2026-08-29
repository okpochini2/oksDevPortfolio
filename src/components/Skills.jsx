import { skills } from "../data/portfolioData";

function Skills() {
return (
<section id="skills">
<div className="section-heading reveal">
<span>MY SKILLS</span>

<h2>Technology Stack</h2>

<p>
The technologies I use to design and develop
modern web experiences.
</p>
</div>

<div className="skills-grid">
{skills.map((skill) => (
<article
className="skill-card reveal"
key={skill.title}
>
<div className="skill-icon">
{skill.icon}
</div>

<h3>{skill.title}</h3>

<p>{skill.description}</p>
</article>
))}
</div>
</section>
);
}

export default Skills;