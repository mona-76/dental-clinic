import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Baby,
  Braces,
  Clock,
  Diamond,
  Drill,
  Siren,
  Smile,
  Sparkles,
  Stethoscope,
  Wand2,
} from "lucide-react";

import "../../styles/services.css";

import Reveal from "../motion/Reveal";
import { services } from "../../lib/clinic";

const iconMap = {
  general: Stethoscope,
  cosmetic: Sparkles,
  implants: Diamond,
  "root-canal": Drill,
  braces: Braces,
  aligners: Smile,
  whitening: Wand2,
  makeover: Sparkles,
  emergency: Siren,
  pediatric: Baby,
};

const filters = [
  "All",
  "Care",
  "Aesthetics",
  "Restore",
  "Align",
];

function Services({ onBook }) {

  const [active, setActive] = useState("All");

  const visible = useMemo(() => {

    if (active === "All") {
      return services;
    }

    return services.filter(
      (service) => service.category === active
    );

  }, [active]);

  return (

    <section id="services" className="services-section">

      <div className="services-container">

        {/* Heading */}

        <div className="services-header">

          <Reveal>

            <div className="services-heading">

              <span className="services-badge">
                Treatments
              </span>

              <h2>
                Everything your smile needs,
                <span> under one roof.</span>
              </h2>

              <p>
                Transparent starting prices,
                realistic chair time,
                and a specialist for every discipline.
              </p>

            </div>

          </Reveal>

          <Reveal delay={120}>

            <div className="filter-buttons">

              {filters.map((filter) => (

                <button
                  key={filter}
                  onClick={() => setActive(filter)}
                  className={
                    active === filter
                      ? "filter-btn active"
                      : "filter-btn"
                  }
                >
                  {filter}
                </button>

              ))}

            </div>

          </Reveal>

        </div>

        <div className="services-grid">

        {visible.map((service, index) => {

          const Icon = iconMap[service.id] || Smile;

          return (

            <Reveal
              key={service.id}
              delay={(index % 3) * 80}
            >

              <article className="service-card">

                <div className="service-top">

                  <div className="service-icon">

                    <Icon size={28} />

                  </div>

                  <span className="service-category">
                    {service.category}
                  </span>

                </div>

                <h3 className="service-title">
                  {service.name}
                </h3>

                <p className="service-description">
                  {service.description}
                </p>

                <div className="service-footer">

                  <div className="service-info">

                    <p className="service-duration">

                      <Clock size={16} />

                      {service.duration}

                    </p>

                    <h4 className="service-price">

                      {service.price}

                      <span> onwards</span>

                    </h4>

                  </div>

                  <button
                    className="book-btn"
                    onClick={() => onBook(service.id)}
                  >

                    Book Now

                    <ArrowUpRight size={18} />

                  </button>

                </div>

              </article>

            </Reveal>

          );

        })}

      </div>

    </div>

  </section>

  );

}

export default Services;