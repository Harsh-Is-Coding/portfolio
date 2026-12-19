import React from "react";
import { Row, Col } from "react-bootstrap";
import Card from "react-bootstrap/Card";

const EXPERIENCE = [
  {
    role: "Software Developer Intern",
    company: "Canada Post Pension Investment",
    dates: "May 2026 – Sept 2026",
    location: "Toronto, ON",
    points: [
      "Engineered a modular Python and SQL ingestion service that loads daily custodian and pricing files (about 40K rows a day) into the investment team's reporting database, replacing hand-run spreadsheet imports.",
      "Wrote 40+ validation and anomaly checks on returns data, each covered by PyTest and merged through Git pull-request reviews, catching feed errors before reports went out.",
      "Replaced manual Excel reports with Power BI dashboards on portfolio performance and asset allocation, saving analysts about 6 hours a week.",
    ],
  },
  {
    role: "Software Developer",
    company: "Intact Financial Corporation",
    dates: "Sept 2025 – Apr 2026",
    location: "Toronto, ON",
    points: [
      "Built back end services and REST APIs in Java and Spring Boot for an Enterprise Content Management platform, adding a caching layer that cut document retrieval time from 800 ms to 600 ms.",
      "Engineered a claims data microservice on AWS Lambda, API Gateway, and DynamoDB, redesigning its partition keys and access patterns so p95 query latency fell from 420 ms to 230 ms.",
      "Resolved 15+ bottlenecks such as unindexed MongoDB queries, adding 120+ JUnit unit and integration tests that ran in a Docker, Jenkins, and GitHub Actions CI/CD pipeline with pull-request code reviews.",
    ],
  },
  {
    role: "Full Stack Software Engineering Intern",
    company: "Laurette Software",
    dates: "Apr 2025 – Aug 2025",
    location: "Remote",
    points: [
      "Built a responsive school directory web app in React and TypeScript with Material-UI components, deployed on AWS and Vercel for 100+ students and staff.",
      "Designed a normalized PostgreSQL schema and Java REST back end with Auth0, JWT, and role-based access control, using parameterized queries and indexes on the most-searched fields.",
      "Shipped admin bulk-edit and Node.js CSV import tools in short Agile iterations with the founder, cutting staff data entry from about 10 to 4 minutes per record.",
    ],
  },
  {
    role: "Software Developer, Exoskeleton Team",
    company: "McMaster University",
    dates: "Dec 2024 – Aug 2025",
    location: "Hamilton, ON",
    points: [
      "Developed a high-frequency data pipeline for 10+ inertial sensors using C++ and ROS, slashing latency by 60% to enable real-time gait control.",
      "Implemented an Extended Kalman Filter for multi-sensor fusion, improving positional tracking accuracy by 35% during dynamic movement.",
      "Deployed AI-driven gait prediction models in Python, achieving 92% accuracy in stride phase detection for adaptive robotic assistance.",
    ],
  },
];

function Experience() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {EXPERIENCE.map((job) => (
        <Col md={10} key={job.company} style={{ paddingBottom: "20px" }}>
          <Card className="project-card-view" style={{ textAlign: "left" }}>
            <Card.Body>
              <Card.Title>
                <span className="purple">{job.role}</span> · {job.company}
              </Card.Title>
              <Card.Subtitle style={{ paddingBottom: "10px", opacity: 0.8 }}>
                {job.dates} | {job.location}
              </Card.Subtitle>
              <ul style={{ marginBottom: 0 }}>
                {job.points.map((point) => (
                  <li key={point} style={{ paddingBottom: "6px" }}>
                    {point}
                  </li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

export default Experience;
