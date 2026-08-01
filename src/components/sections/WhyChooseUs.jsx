import {
  BadgeCheck,
  CalendarClock,
  HeartHandshake,
  MonitorSmartphone,
  ShieldPlus,
  Sparkles,
} from "lucide-react";

import "../../styles/whyChooseUs.css";
import Reveal from "../motion/Reveal";
import { whyChooseUs } from "../../lib/clinic";

const icons = [
  MonitorSmartphone,
  HeartHandshake,
  Sparkles,
  BadgeCheck,
  CalendarClock,
  ShieldPlus,
];

function WhyChooseUs() {
  return (
    <section id="why" className="why-section">

      <div className="why-container">

        {/* Heading */}

        <Reveal>
          <div className="why-heading">

            <span className="why-badge">
              Why Lumina
            </span>

            <h2>
              Six reasons patients
              <span> stay for life.</span>
            </h2>

            <p>
              We removed everything people dislike about the dentist and
              rebuilt the experience around precision, comfort and honesty.
            </p>

          </div>
        </Reveal>

        {/* Cards */}

        <div className="why-grid">

          {whyChooseUs.map((item, index) => {

          const Icon = icons[index];

return (
  <Reveal
    key={item.title}
    delay={index * 70}
  >
    <article className="why-card">

      <div className="card-glow"></div>

      <div className="why-icon">
        <Icon size={24} />
      </div>

      <h3>{item.title}</h3>

      <p>{item.body}</p>

    </article>
  </Reveal>
);


          })}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;