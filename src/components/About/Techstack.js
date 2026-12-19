import React from "react";
import { Col, Row } from "react-bootstrap";
import { CgCPlusPlus } from "react-icons/cg";
import {
  DiJava,
  DiPython,
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMongodb,
  DiGit,
} from "react-icons/di";
import {
  SiTypescript,
  SiSpringboot,
  SiAmazonaws,
  SiDocker,
  SiPostgresql,
  SiJenkins,
  SiRos,
} from "react-icons/si";

// Matches the Technical Skills section of the resume.
const SKILLS = [
  { name: "Java", Icon: DiJava },
  { name: "Python", Icon: DiPython },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "JavaScript", Icon: DiJavascript1 },
  { name: "C++", Icon: CgCPlusPlus },
  { name: "Spring Boot", Icon: SiSpringboot },
  { name: "React", Icon: DiReact },
  { name: "Node.js", Icon: DiNodejs },
  { name: "AWS", Icon: SiAmazonaws },
  { name: "Docker", Icon: SiDocker },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "MongoDB", Icon: DiMongodb },
  { name: "Jenkins", Icon: SiJenkins },
  { name: "ROS", Icon: SiRos },
  { name: "Git", Icon: DiGit },
];

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {SKILLS.map(({ name, Icon }) => (
        <Col xs={4} md={2} className="tech-icons" key={name} title={name}>
          <Icon aria-label={name} />
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
