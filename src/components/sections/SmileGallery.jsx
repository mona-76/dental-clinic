import "../../styles/smileGallery.css";

import { useRef, useState } from "react";

import { MoveHorizontal } from "lucide-react";

import Reveal from "../motion/Reveal";

import smileBefore from "../../assets/smile-before.jpg";
import smileAfter from "../../assets/smile-after.jpg";

const cases = [
  {
    title: "Porcelain Veneers",
    category: "Cosmetic",
    duration: "3 Visits",
  },
  {
    title: "Full-Arch Implants",
    category: "Implants",
    duration: "1 Day",
  },
  {
    title: "Aligner Correction",
    category: "Aligners",
    duration: "11 Months",
  },
  {
    title: "Laser Whitening",
    category: "Whitening",
    duration: "45 Minutes",
  },
];

const filters = [
  "All",
  "Cosmetic",
  "Implants",
  "Aligners",
  "Whitening",
];

function SmileGallery() {

  const [position, setPosition] = useState(52);

  const [filter, setFilter] = useState("All");

  const trackRef = useRef(null);

  const visible =
    filter === "All"
      ? cases
      : cases.filter((item) => item.category === filter);

  return (

    <section
      id="gallery"
      className="gallery-section"
    >

      <div className="gallery-container">

        {/* Heading */}

        <Reveal>

          <div className="gallery-heading">

            <span className="gallery-badge">
              Smile Gallery
            </span>

            <h2>

              Drag the handle.

              <span> See the difference.</span>

            </h2>

            <p>

              Unretouched clinical photography
              from our Chennai studio,
              shared with patient consent.

            </p>

          </div>

        </Reveal>

        <div className="gallery-grid">

          {/* Before / After Slider */}

          <Reveal>

            <div
              ref={trackRef}
              className="gallery-slider"
            >

              <img
                src={smileAfter}
                alt="After Treatment"
                className="after-image"
              />

              <div
                className="before-wrapper"
                style={{
                  width: `${position}%`,
                }}
              >

                <img
  src={smileBefore}
  alt="Before Treatment"
  className="before-image"
/>

              </div>

              <div
                className="slider-line"
                style={{
                  left: `${position}%`,
                }}
              >

                <div className="slider-handle">

                  <MoveHorizontal size={18} />

                </div>

              </div>

              <span className="before-tag">
                Before
              </span>

              <span className="after-tag">
                After
              </span>

              <input
                type="range"
                min="2"
                max="98"
                value={position}
                onChange={(e) =>
                  setPosition(Number(e.target.value))
                }
                className="slider-input"
              />

            </div>

          </Reveal>

          {/* Right Side */}

          <div className="gallery-right">

            <Reveal delay={80}>

              <div className="gallery-filters">

                {filters.map((item) => (

                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={
                      filter === item
                        ? "active-filter"
                        : ""
                    }
                  >

                    {item}

                  </button>

                ))}

              </div>

            </Reveal>

            {visible.map((item, index) => (

              <Reveal
                key={item.title}
                delay={120 + index * 70}
              >

                <article className="case-card">

                  <div>

                    <h3>
                      {item.title}
                    </h3>

                    <p>

                      {item.category}

                      {" • "}

                      Completed in {item.duration}

                    </p>

                  </div>

                  <span className="case-number">

                    0{index + 1}

                  </span>

                </article>

              </Reveal>

            ))}

          </div>

        </div>

      </div>

    </section>

  );

}

export default SmileGallery;