import React from "react";
import logo from "../assets/logo-1.png";
import "../Sass/Navbar.scss";
import "../Css/Navbar.css";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const Navbar = () => {
  return (
    <div className="container  d-flex justify-content-between align-items-center">
      <div>
        <img src={logo} alt="" />
      </div>
      <div className="navigation d-flex justify-content-between align-items-center gap-4">
        <div
          className="dropdown-btn"
          data-bs-toggle="dropdown"
          data-bs-target="#home"
        >
          <a className="nav-headings" href="">
            HOME <KeyboardArrowDownIcon />
          </a>
          {/* <a className="" href="#">
            <span className="visually-hidden">dropdown</span>
          </a> */}
        </div>
        <ul className="dropdown-menu" id="home">
          <li>
            <a className="dropdown-item" href="#">
              Home One
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Home Two
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Home Three
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Home Dark
            </a>
          </li>
          <li>
            <div>
              <a className="dropdown-item" href="#">
                Header Styles
              </a>
            </div>
            <ul className="dropdown-menu">
              <li>
                <a href="">Header One</a>
              </li>
              <li>
                <a href="">Header Two</a>
              </li>
              <li>
                <a href="">Header-three</a>
              </li>
            </ul>
          </li>
          <li>
            <div>
              <a className="dropdown-item " href="#">
                One Page Styles
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a href="">One Page Styles One</a>
                </li>
                <li>
                  <a href="">One Page Styles Two</a>
                </li>
                <li>
                  <a href="">One Page Styles Three</a>
                </li>
              </ul>
            </div>
          </li>
        </ul>
        <a className="nav-headings" href="">
          ABOUT US
        </a>
        <a className="nav-headings" href="">
          SERVICE
        </a>
        <a className="nav-headings" href="">
          TESTIMONIAL
        </a>
        <a className="nav-headings" href="">
          PRODUCT
        </a>
        {/* <a className="nav-headings" href="">
          PROJECTS
        </a> */}
        <a className="nav-headings" href="">
          PRICING
        </a>
        <a className="nav-headings" href="">
          BLOG
        </a>
      </div>
      <div class="d-flex align-items-center gap-3">
        <i class="search border-1 border-black bi bi-search"></i>
        <button class="btn quote-btn position-relative overflow-hidden px-4 py-3">
          <span class="layer base"></span>
          <span class="layer top"></span>
          <span class="layer bottom"></span>
          <span class="btn-text text-light position-relative">GET A QUOTE</span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
