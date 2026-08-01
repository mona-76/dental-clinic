import "../../styles/technology.css";

import {
  Cpu,
  Layers,
  Radiation,
  ScanLine,
  Zap,
} from "lucide-react";

import Reveal from "../motion/Reveal";

import { technologies } from "../../lib/clinic";

import clinicInterior from "../../assets/clinic-interior.jpg";

import {
  Sparkles,
  Microscope,
  ShieldCheck
} from "lucide-react";

const icons = [
  ScanLine,
  Zap,
  Radiation,
  Cpu,
  Layers,
  Sparkles,
  Microscope,
  ShieldCheck
];
function Technology() {
  return (
    <section id="technology" className="technology">

      {/* Background */}

      <div className="technology-background">

        <div className="tech-circle tech-circle1"></div>

        <div className="tech-circle tech-circle2"></div>

      </div>

      <div className="technology-container">

        {/* Left Side */}

        <Reveal>

          <div className="technology-left">

            <div className="technology-heading">

              <span className="technology-badge">
                Technology
              </span>

              <h2>
                Precision you can
                <span> actually see.</span>
              </h2>

              <p>
                Our operatories run on the same digital workflow used by
                leading teaching hospitals so diagnosis is objective
                and results are predictable.
              </p>

            </div>

            <div className="technology-image">

              <img
                src={clinicInterior}
                alt="Interior of Lumina Dental Studio"
              />

            </div>

          </div>

        </Reveal>

        {/* Right Side */}

        <div className="technology-grid">

          {technologies.map((tech, index) => {

            const Icon = icons[index];

            return (

              <Reveal
  key={tech.name}
  delay={index * 80}
  className={
    index === technologies.length - 1
      ? "technology-card-wide"
      : ""
  }
>
  <div className="technology-card">

                  <div className="technology-card-top">

                    <div className="technology-icon">

                      <Icon size={24} />

                    </div>

                    <span className="technology-metric">

                      {tech.metric}

                    </span>

                  </div>

                  <h3>

                    {tech.name}

                  </h3>

                  <p>

                    {tech.description}

                  </p>

                </div>

              </Reveal>

            );

          })}

        </div>

      </div>

    </section>
  );
}

export default Technology;