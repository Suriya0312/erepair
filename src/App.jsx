import React from "react";
import Button from "react-bootstrap/Button";
import { AccessAlarm, ThreeDRotation } from "@mui/icons-material";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Sass/App.scss";
import "./Css/App.css";
import Navbar from "./Components/Navbar";

const App = () => {
  return (
    <div>
      <div className="headline-bg d-none d-md-block ">
        <div className="container  d-flex justify-content-between h-100">
          <div className="align-items-center d-flex fs-6 gap-4 headline justify-content-center text-white">
            <div className="headline-info align-items-center d-flex gap-2">
              <i class="bi bi-envelope"></i>
              <p className="text-decoration-none text-white m-0" href="#">
                example@gamil.com
              </p>
            </div>
            <hr />
            <div className="headline-info align-items-center d-flex gap-2">
              <i class="bi bi-geo-alt"></i>
              <p className="text-decoration-none text-white m-0">
                12 Green Road, 05 New York
              </p>
            </div>
          </div>
          <div className="icons align-items-center d-flex fs-2 gap-1 headline-left">
            <a
              className="social-icon d-flex align-items-center justify-content-center"
              href="#"
            >
              {" "}
              <i class="fa-brands fa-facebook-f text-light fs-7 "></i>
            </a>
            <a
              className="social-icon d-flex align-items-center justify-content-center"
              href="#"
            >
              <i class="bi bi-twitter-x text-light fs-6"></i>
            </a>
            <a
              className="social-icon d-flex align-items-center justify-content-center"
              href="#"
            >
              <i class="fa-brands fa-linkedin-in text-light fs-6"></i>
            </a>
            <a
              className="social-icon d-flex align-items-center justify-content-center"
              href="#"
            >
              <i class="bi bi-instagram text-light fs-6"></i>
            </a>
          </div>
        </div>
      </div>
      <Navbar></Navbar>
    </div>
  );
};

export default App;
