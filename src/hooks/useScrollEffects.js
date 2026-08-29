import { useEffect } from "react";

function useScrollEffects() {
useEffect(() => {
const scrollProgress = document.getElementById("scrollProgress");

const handleScroll = () => {
const scrollTop = window.scrollY;

const documentHeight =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;

const progress =
documentHeight > 0
? (scrollTop / documentHeight) * 100
: 0;

scrollProgress.style.width = `${progress}%`;

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

let currentSection = "";

sections.forEach((section) => {
const sectionTop = section.offsetTop - 140;

if (scrollTop >= sectionTop) {
currentSection = section.getAttribute("id");
}
});

navItems.forEach((link) => {
link.classList.remove("active");

if (
link.getAttribute("href") === `#${currentSection}`
) {
link.classList.add("active");
}
});
};

const revealElements =
document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
(entries) => {
entries.forEach((entry) => {
if (entry.isIntersecting) {
entry.target.classList.add("visible");
revealObserver.unobserve(entry.target);
}
});
},
{
threshold: 0.12
}
);

revealElements.forEach((element) => {
revealObserver.observe(element);
});

window.addEventListener("scroll", handleScroll);

handleScroll();

return () => {
window.removeEventListener("scroll", handleScroll);
revealObserver.disconnect();
};
}, []);
}

export default useScrollEffects;