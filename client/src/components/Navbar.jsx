import { BriefcaseBusiness, Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="brand">
        <span className="brand-icon">
          <BriefcaseBusiness size={21} />
        </span>
        <span>HireHub</span>
      </a>

      <div className="nav-links">
        <a href="#jobs">Find Jobs</a>
        <a href="#companies">Companies</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-actions">
        <button className="btn btn-ghost">Log In</button>
        <button className="btn btn-primary">Get Started</button>
      </div>

      <button className="mobile-menu" aria-label="Open navigation">
        <Menu size={24} />
      </button>
    </nav>
  );
}

export default Navbar;