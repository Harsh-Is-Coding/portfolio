import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Harsh Shukla </span>
            from <span className="purple"> Ontario, Canada</span>.
            <br />
            I am studying Software Engineering (Co-op) at{" "}
            <span className="purple">McMaster University</span> with a{" "}
            <span className="purple">3.7/4.0 GPA</span>, graduating in April
            2028.
            <br />
            <br />
            I have worked as a Software Developer at{" "}
            <span className="purple">Intact Financial Corporation</span>, a
            Software Developer Intern at{" "}
            <span className="purple">Canada Post Pension Investment</span>, and a
            Full Stack Software Engineering Intern at{" "}
            <span className="purple">Laurette Software</span>. I also built
            real-time robotics software for McMaster's{" "}
            <span className="purple">Exoskeleton Team</span>.
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Motorsports
            </li>
            <li className="about-activity">
              <ImPointRight /> Watching Movies
            </li>
          </ul>

       
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
