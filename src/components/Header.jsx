import { useEffect, useState } from "react";

function Header() {
const [menuOpen, setMenuOpen] = useState(false);

useEffect(() => {
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
document.body.classList.add("dark-mode");
}

const handleEscape = (event) => {
if (event.key === "Escape") {
setMenuOpen(false);
}
};

document.addEventListener("keydown", handleEscape);

return () => {
document.removeEventListener("keydown", handleEscape);
};
  }, []);

const setTheme = (theme) => {
if (theme === "dark") {
document.body.classList.add("dark-mode");
} else {
document.body.classList.remove("dark-mode");
}

localStorage.setItem("portfolio-theme", theme);
};

const closeMenu = () => {
setMenuOpen(false);
};

return (
<header>
<nav className="nav-container">
<a
href="#home"
className="logo"
onClick={closeMenu}
>
OKS <span>DEV</span>
</a>

<div
className={`nav-links ${
menuOpen ? "open" : ""
}`}
id="navLinks"
>
<a
href="#home"
className="nav-link active"
onClick={closeMenu}
>
Home
</a>

<a
href="#about"
className="nav-link"
onClick={closeMenu}
>
About
</a>

<a
href="#skills"
className="nav-link"
onClick={closeMenu}
>
Skills
</a>

<a
href="#projects"
className="nav-link"
onClick={closeMenu}
>
Projects
</a>

<a
href="#services"
className="nav-link"
onClick={closeMenu}
>
Services
</a>

<a
href="#contact"
className="nav-link"
onClick={closeMenu}
>
Contact
</a>
</div>

<div className="nav-right">
<button
className="menu-toggle"
type="button"
aria-label="Open navigation menu"
aria-expanded={menuOpen}
onClick={() => setMenuOpen(!menuOpen)}
>
<img src="/Toggle.png" alt="Menu" />
</button>

<div className="theme-controls">
<button
className="theme-btn"
type="button"
onClick={() => setTheme("dark")}
>
☾ Dark
</button>

<button
className="theme-btn"
type="button"
onClick={() => setTheme("light")}
>
☀ Light
</button>
</div>
</div>
</nav>
</header>
);
}

export default Header;