import {
  Clock,
  Mail,
  MapPin,
  Phone,
  Siren
} from "lucide-react";

import Reveal from "../motion/Reveal";
import SectionHeading from "../ui/SectionHeading";

import { clinic } from "../../lib/clinic";

import "../../styles/contact.css";


export default function Contact() {


  return (

    <section 
      id="contact" 
      className="contact-section"
    >


      <div className="contact-container">


        <Reveal>

          <SectionHeading

            eyebrow="Visit Us"

            title="In the heart of"

            highlight="Nungambakkam."

            description="Valet parking, wheelchair access and a lounge that feels nothing like a waiting room."

          />

        </Reveal>




        <div className="contact-grid">


          {/* MAP SECTION */}

          <Reveal>


            <div className="map-card">


              <iframe

                title={`Map showing ${clinic.name} in Chennai`}

                src="https://www.openstreetmap.org/export/embed.html?bbox=80.22%2C13.03%2C80.28%2C13.08&layer=mapnik&marker=13.0569%2C80.2425"

                loading="lazy"

              />


              <div className="map-overlay">


                <MapPin />
                <p>

                  {clinic.address}

                </p>


              </div>


            </div>


          </Reveal>






          {/* CONTACT DETAILS */}


          <div className="contact-details">



            <Reveal delay={80}>


              <div className="contact-small-grid">


                <ContactCard

                  icon={Phone}

                  label="Reception"

                  value={clinic.phone}

                  link={`tel:${clinic.phone.replace(/\s/g,"")}`}

                />


                <ContactCard

                  icon={Mail}

                  label="Email"

                  value={clinic.email}

                  link={`mailto:${clinic.email}`}

                />


              </div>


            </Reveal>






            {/* Emergency */}


            <Reveal delay={140}>


              <a

                href={`tel:${clinic.emergency.replace(/\s/g,"")}`}

                className="emergency-card"

              >


                <div className="emergency-title">


                  <Siren />

                  <span>
                    24 / 7 Emergency
                  </span>


                </div>


                <h3>

                  {clinic.emergency}

                </h3>


                <p>

                  Trauma, severe pain or swelling —
                  call any hour, any day.

                </p>


              </a>


            </Reveal>






            {/* Working Hours */}


            <Reveal delay={200}>


              <div className="hours-card">


                <div className="hours-title">


                  <Clock />

                  <span>
                    Working Hours
                  </span>


                </div>




                <dl>


                  {

                    clinic.hours.map((slot)=>(

                      <div 
                        className="hours-row"
                        key={slot.days}
                      >


                        <dt>
                          {slot.days}
                        </dt>


                        <dd>
                          {slot.time}
                        </dd>


                      </div>


                    ))

                  }


                </dl>


              </div>


            </Reveal>



          </div>


        </div>


      </div>


    </section>

  );

}






function ContactCard({
  icon:Icon,
  label,
  value,
  link
}){


return (

<a

href={link}

className="contact-card"

>


<Icon/>


<p>
{label}
</p>


<h4>
{value}
</h4>


</a>


)

}