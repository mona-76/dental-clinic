import { useMemo, useState } from "react";
import { Minus, Plus, Search } from "lucide-react";

import "../../styles/faq.css";

import Reveal from "../motion/Reveal";
import { faqs } from "../../lib/clinic";


function Faq() {

  const [query, setQuery] = useState("");

  const [open, setOpen] = useState(0);


  const filtered = useMemo(() => {

    const q = query.trim().toLowerCase();

    if (!q) return faqs;


    return faqs.filter((faq) =>
      (faq.q + faq.a)
        .toLowerCase()
        .includes(q)
    );

  }, [query]);



  return (

    <section id="faq" className="faq-section">

      <div className="faq-container">


        {/* LEFT SIDE */}

        <Reveal>

          <div className="faq-heading">

            <span className="faq-badge">
              FAQ
            </span>


            <h2>

              Straight answers,

              <span>
                no jargon.
              </span>

            </h2>


            <p>
              Still unsure? Our treatment coordinators reply
              to WhatsApp within minutes during clinic hours.
            </p>


            <div className="faq-search">

              <Search size={18}/>


              <input

                type="text"

                placeholder="Search questions..."

                value={query}

                onChange={(e)=>setQuery(e.target.value)}

              />

            </div>


          </div>

        </Reveal>




        {/* RIGHT SIDE */}


        <Reveal delay={100}>


          <div className="faq-box">


          {
            filtered.length === 0 ?

            (

              <p className="faq-empty">

                No questions matched "{query}"

              </p>

            )

            :

            filtered.map((faq,index)=>{


              const expanded = open === index;


              return (

              <div
                className="faq-item"
                key={faq.q}
              >


                <button

                  className="faq-question"

                  onClick={()=>setOpen(
                    expanded ? null : index
                  )}

                >


                  <span
                    className={
                      expanded
                      ?
                      "active"
                      :
                      ""
                    }
                  >

                    {faq.q}

                  </span>



                  <div
                    className={
                      expanded
                      ?
                      "faq-icon active"
                      :
                      "faq-icon"
                    }
                  >

                    {
                      expanded
                      ?
                      <Minus size={16}/>
                      :
                      <Plus size={16}/>
                    }

                  </div>


                </button>



                <div

                  className={
                    expanded
                    ?
                    "faq-answer open"
                    :
                    "faq-answer"
                  }

                >

                  <p>

                    {faq.a}

                  </p>

                </div>


              </div>


              );


            })

          }


          </div>


        </Reveal>


      </div>


    </section>

  );

}


export default Faq;