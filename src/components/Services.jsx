import { services } from "../data/portfolioData";

function Services() {
return (
<section id="services">
<div className="section-heading reveal">
<span>WHAT I DO</span>

<h2>Services</h2>

<p>
Practical frontend development services for
individuals, businesses and digital projects.
</p>
</div>

<div className="services-grid">
{services.map((service) => (
<article
className="service reveal"
key={service.title}
>
<div className="service-icon">
{service.icon}
</div>

<h3>{service.title}</h3>

<p>{service.description}</p>
</article>
))}
</div>
</section>
);
}

export default Services;