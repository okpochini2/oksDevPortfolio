import { projects } from "../data/portfolioData";

function Projects() {
return (
<section id="projects">
<div className="section-heading reveal">
<span>MY WORK</span>

<h2>Featured Projects</h2>

<p>
A selection of projects demonstrating my
frontend development and problem-solving
abilities.
</p>
</div>

<div className="projects-grid">
{projects.map((project) => (
<article
className="project-card reveal"
key={project.number}
>
<div className="project-number">
{project.number}
</div>

<h3>{project.title}</h3>

<p>{project.description}</p>

<div className="project-tags">
{project.tags.map((tag) => (
<span key={tag}>{tag}</span>
))}
</div>

<a
href={project.url}
className="project-link"
target="_blank"
rel="noopener noreferrer"
>
View Project →
</a>
</article>
  ))}
</div>
</section>
);
}

export default Projects;