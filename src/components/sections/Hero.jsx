import "../../styles/hero.css";

import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  UserRound,
} from "lucide-react";

import Counter from "../motion/Counter";
import heroPatient from "../../assets/hero-patient.jpg";

const stats = [
  {
    value: 4.9,
    suffix: " / 5",
    decimals: 1,
    label: "Google Rating",
    icon: Star,
  },
  {
    value: 0,
    suffix: "",
    decimals: 0,
    label: "NABH Certified Clinic",
    icon: ShieldCheck,
    textValue: "NABH",
  },
  {
    value: 20,
    suffix: "+",
    decimals: 0,
    label: "Years of Excellence",
    icon: UserRound,
  },
];
const heroMetrics = [
  {
    value: 10000,
    suffix: "+",
    decimals: 0,
    label: "Happy Patients",
  },
  {
    value: 20,
    suffix: "+",
    decimals: 0,
    label: "Years Experience",
  },
  {
    value: 15,
    suffix: "",
    decimals: 0,
    label: "Expert Dentists",
  },
  {
    value: 4.9,
    suffix: "★",
    decimals: 1,
    label: "Patient Rating",
  },
];

function Hero() {
  return (
    <section id="top" className="hero">

      {/* Background decorative elements */}

      <div className="circle circle1"></div>
      <div className="circle circle2"></div>
      <div className="circle circle3"></div>

      <svg className="hero-grid">
        <defs>
          <pattern
            id="grid"
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M56 0H0V56"
              fill="none"
              stroke="#d9e8ff"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="hero-container">

        {/* =========================
            LEFT CONTENT
        ========================== */}

        <div className="hero-content">

          {/* Badge */}

          <div className="hero-badge">
            <Sparkles size={15} />

            <span>
              Chennai's Digital First Dental Studio
            </span>
          </div>


          {/* Heading */}

          <h1 className="hero-title">

            <span>Your Smile</span>

            <span>Deserves</span>

            <span className="gradient-text">
              World-
            </span>

            <span className="gradient-text">
              Class Care.
            </span>

          </h1>


          {/* Description */}

          <p className="hero-description">
            Advanced dentistry. Compassionate care. Beautiful smiles —
            planned in 3D and delivered by specialists who treat every
            patient like family.
          </p>


          {/* Buttons */}

          <div className="hero-buttons">

            <a
              href="#booking"
              className="btn-primary"
            >
              <span>Book Appointment</span>

              <ArrowRight size={18} />
            </a>


            <a
              href="#doctors"
              className="btn-secondary"
            >
              <Stethoscope size={18} />

              <span>Meet Our Doctors</span>
            </a>

          </div>


          {/* =========================
              STATS
          ========================== */}

          <div className="hero-stats">

            {stats.map((stat) => {

              const Icon = stat.icon;

              return (
                <div
                  className="stat-card"
                  key={stat.label}
                >

                  <div className="stat-icon">
                    <Icon size={15} />
                  </div>

                  <div className="stat-content">

                    <h2 className="stat-number">

                      {stat.textValue ? (
                        stat.textValue
                      ) : (
                        <Counter
                          value={stat.value}
                          suffix={stat.suffix}
                          decimals={stat.decimals || 0}
                        />
                      )}

                    </h2>

                    <p className="stat-label">
                      {stat.label}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>
{/* =========================
    HERO METRICS
========================= */}

<div className="hero-metrics">

  {heroMetrics.map((metric) => (
    <div
      className="hero-metric"
      key={metric.label}
    >

      <div className="hero-metric-number">
        <Counter
          value={metric.value}
          suffix={metric.suffix}
          decimals={metric.decimals}
        />
      </div>

      <div className="hero-metric-label">
        {metric.label}
      </div>

    </div>
  ))}

</div>
        </div>


        {/* =========================
            RIGHT IMAGE
        ========================== */}

        <div className="hero-image-wrapper">

          <div className="hero-image">

            <img
              src={heroPatient}
              alt="Smiling patient after treatment"
              className="hero-img"
            />


            {/* =========================
                GOOGLE REVIEW CARD
            ========================== */}

            <div className="review-card glass">

              <div className="stars">

                {[1, 2, 3, 4, 5].map((item) => (
                  <Star
                    key={item}
                    size={14}
                    fill="currentColor"
                  />
                ))}

              </div>

              <p>
                <strong>4.9</strong>
                <span> · 1,842 Google reviews</span>
              </p>

            </div>


            {/* =========================
                PAIN FREE CARD
            ========================== */}

            <div className="pain-card glass">

              <div className="promise-header">

                <ShieldCheck size={17} />

                <h4>
                  Pain-free promise
                </h4>

              </div>

              <p>
                98% of patients rate their visit
                as comfortable or better.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;