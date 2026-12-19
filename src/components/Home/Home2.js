import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import { AiFillGithub, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
            I fell in love with programming, and I've learned quite a bit along the way! 😊
              <br />
              <br />I work mostly in
              <i>
                <b className="purple"> Java, Python, and TypeScript</b>
              </i>
              , with some C++ along the way.
              <br />
              <br />
              I enjoy building{" "}
              <i>
                <b className="purple">back end services and REST APIs </b>
              </i>
              with <b className="purple">Spring Boot</b> and{" "}
              <b className="purple">Node.js</b>, full stack apps with{" "}
              <b className="purple">React</b>,{" "}
              <i>
                <b className="purple">AI-powered apps</b>
              </i>{" "}
              built on LLMs and vector embeddings, and real-time robotics
              software in <b className="purple">C++ and ROS</b>.
              <br />
              <br />
              On the cloud side, I ship with
              <i>
                <b className="purple"> AWS, Docker, and CI/CD pipelines</b>
              </i>
              , backed by <b className="purple">PostgreSQL</b> and{" "}
              <b className="purple">MongoDB</b>.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Harsh-Is-Coding"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/harsh-shukla-4b573523b/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="mailto:harshshukla1912@gmail.com"
                  className="icon-colour  home-social-icons"
                  aria-label="Email"
                >
                  <AiOutlineMail />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
