import "../../styles/doctors.css";

import { Award, Languages, Star } from "lucide-react";

import Reveal from "../motion/Reveal";

import { doctors } from "../../lib/doctors";

function Doctors({ onBook }) {
  return (
    <section id="doctors" className="doctor-section">

      <div className="doctor-container">

        {/* Heading */}

        <Reveal>

          <div className="doctor-heading">

            <span className="doctor-badge">
              Our Specialists
            </span>

            <h2>
              Led by clinicians who
              <span> teach their craft.</span>
            </h2>

            <p>
              Every treatment plan is reviewed by at least two specialists
              before a single instrument is picked up.
            </p>

          </div>

        </Reveal>

        {/* Doctor Cards */}

        <div className="doctor-grid">

          {doctors.map((doctor, index) => (

            <Reveal
              key={doctor.id}
              delay={index * 90}
            >

              <article className="doctor-card">

                {/* Image */}

                <div className="doctor-image">

                  <img
                    src={doctor.image}
                    alt={`${doctor.name}, ${doctor.specialization}`}
                    loading="lazy"
                  />

                  <div className="doctor-overlay"></div>

                  {/* Rating */}

                  <div className="doctor-rating">

                    <Star
                      size={15}
                      fill="currentColor"
                    />

                    <span>{doctor.rating}</span>

                    <small>({doctor.reviews})</small>

                  </div>

                  {/* Name */}

                  <div className="doctor-name">

                    <h3>{doctor.name}</h3>

                    <p>{doctor.qualification}</p>

                  </div>

                </div>

                {/* Details */}

                <div className="doctor-content">

                  <h4>{doctor.specialization}</h4>

                  <div className="doctor-info">

                    <p>

                      <Award size={17} />

                      {doctor.experience} of clinical practice

                    </p>

                    <p>

                      <Languages size={17} />

                      {doctor.languages.join(" • ")}

                    </p>

                  </div>

                  <div className="doctor-buttons">

                    <button
                      onClick={() => onBook(doctor.id)}
                      className="doctor-book-btn"
                    >
                      Book Consultation
                    </button>

                    <a
                      href="#booking"
                      className="doctor-profile-btn"
                    >
                      Profile
                    </a>

                  </div>

                </div>

              </article>

            </Reveal>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Doctors;