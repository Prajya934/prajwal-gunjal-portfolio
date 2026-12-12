import HoverLinks from "./HoverLinks";
import Lenis from "lenis";
import "./styles/Navbar.css";

export let lenis: Lenis | null = null;

const Navbar = () => {

  return (
    <>
      <div className="header">
        <a href={import.meta.env.BASE_URL} className="navbar-title" data-cursor="disable">
          PG
        </a>
        <a
          href="mailto:gunjalprajwal69@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          gunjalprajwal69@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#education" href="#education">
              <HoverLinks text="PROFILE" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
