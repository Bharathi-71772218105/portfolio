import { Link } from "react-scroll";

function Header() {
  return (
    <header
      style={{
        padding: "20px",
        background: "#222",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <h1>My Portfolio</h1>
      <nav>
        <Link to="about" smooth={true} duration={500} style={navStyle}>
          About
        </Link>
        <Link to="skills" smooth={true} duration={500} style={navStyle}>
          Skills
        </Link>
        <Link to="projects" smooth={true} duration={500} style={navStyle}>
          Projects
        </Link>
        <Link to="contact" smooth={true} duration={500} style={navStyle}>
          Contact
        </Link>
      </nav>
    </header>
  );
}

const navStyle = { margin: "0 15px", cursor: "pointer", color: "#fff" };

export default Header;
