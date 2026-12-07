import { BriefcaseBusiness } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <a href="/" className="brand">
        <span className="brand-icon">
          <BriefcaseBusiness size={19} />
        </span>
        HireHub
      </a>

      <p>Connecting talent with opportunity.</p>

      <span className="copyright">
        © {new Date().getFullYear()} HireHub. All rights reserved.
      </span>
    </footer>
  );
}

export default Footer;