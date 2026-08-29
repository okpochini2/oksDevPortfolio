function Footer() {
const year = new Date().getFullYear();

return (
<footer>
<p>
&copy;{" "}
<span id="year">{year}</span>{" "}
<span className="footer-name">
OKS-DEV
</span>.
All rights reserved.
</p>
</footer>
);
}

export default Footer;