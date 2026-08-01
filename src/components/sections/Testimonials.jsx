import "../../styles/testimonial.css";

import { useEffect, useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  PlayCircle,
  Quote,
  Star,
} from "lucide-react";

import Reveal from "../motion/Reveal";

import { testimonials } from "../../lib/clinic";

function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6500);

    return () => clearInterval(timer);
  }, [paused]);

  const active = testimonials[index];

  return (
    <section
      id="testimonials"
      className="testimonials-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="testimonials-container">

        {/* Heading */}

        <Reveal>

          <div className="testimonials-heading">

            <span className="heading-badge">
              Patient Stories
            </span>

            <h2>
              1,842 reviews.
              <span> An average of 4.9 stars.</span>
            </h2>

            <p>
              Real outcomes from people across Chennai who
              decided their smile was worth it.
            </p>

          </div>

        </Reveal>

        <div className="testimonials-grid">

          {/* Left Review Card */}

          <Reveal>

            <article className="testimonial-card">

              <Quote className="quote-icon" />

              <div className="testimonial-top">

                <div className="testimonial-stars">

                  {Array.from({ length: active.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      fill="currentColor"
                    />
                  ))}

                </div>

                <p
                  key={active.name}
                  className="testimonial-text"
                >
                  "{active.quote}"
                </p>

              </div>

              <div className="testimonial-footer">

                <div className="testimonial-user">

                  <div className="user-circle">
                    {active.initials}
                  </div>

                  <div>

                    <h4>{active.name}</h4>

                    <p>{active.role}</p>

                  </div>

                </div>

                <div className="testimonial-buttons">

                  <button
                    onClick={() =>
                      setIndex(
                        (prev) =>
                          (prev - 1 + testimonials.length) %
                          testimonials.length
                      )
                    }
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <button
                    onClick={() =>
                      setIndex(
                        (prev) =>
                          (prev + 1) %
                          testimonials.length
                      )
                    }
                  >
                    <ChevronRight size={18} />
                  </button>

                </div>

              </div>

              <div className="testimonial-dots">

                {testimonials.map((item, i) => (

                  <button
                    key={item.name}
                    onClick={() => setIndex(i)}
                    className={
                      i === index
                        ? "dot active-dot"
                        : "dot"
                    }
                  />

                ))}

              </div>

            </article>

          </Reveal>

          {/* Right Side */}

          <div className="testimonial-right">

            <Reveal delay={80}>

              <article className="video-card">

                <span className="video-label">
                  Video Story
                </span>

                <h3>
                  Twelve years of hiding my teeth —
                  undone in one afternoon.
                </h3>

                <button className="video-button">

                  <PlayCircle size={46} />

                  <span>
                    Watch Priya's Story · 2:14
                  </span>

                </button>

              </article>

            </Reveal>

            <Reveal delay={160}>

              <article className="rating-card">

                <div className="rating-top">

                  <h2>4.9</h2>

                  <div>

                    <div className="rating-stars">

                      {[1, 2, 3, 4, 5].map((item) => (
                        <Star
                          key={item}
                          size={16}
                          fill="currentColor"
                        />
                      ))}

                    </div>

                    <p>
                      Google Verified Reviews
                    </p>

                  </div>

                </div>

                <div className="rating-bars">

                  {[
                    ["5★", 92],
                    ["4★", 6],
                    ["3★", 1],
                    ["2★", 1],
                  ].map(([label, percent]) => (

                    <div
                      key={label}
                      className="rating-row"
                    >

                      <span>{label}</span>

                      <div className="bar">

                        <div
                          className="fill"
                          style={{
                            width: `${percent}%`,
                          }}
                        />

                      </div>

                      <span>{percent}%</span>

                    </div>

                  ))}

                </div>

              </article>

            </Reveal>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Testimonials;