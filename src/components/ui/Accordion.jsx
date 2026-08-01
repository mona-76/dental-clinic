import { useState } from "react";
import { ChevronDown } from "lucide-react";
import "./accordion.css";


export function Accordion({
  children,
  type = "single"
}) {

  return (
    <div className={`accordion ${type}`}>
      {children}
    </div>
  );

}



export function AccordionItem({

  children,
  value

}) {


  const [open, setOpen] = useState(false);


  return (

    <div
      className={`accordion-item ${open ? "active" : ""}`}
    >

      {children({
        open,
        setOpen,
        value
      })}

    </div>

  );

}






export function AccordionTrigger({

  children,
  open,
  setOpen

}) {


  return (

    <button

      className="accordion-trigger"

      onClick={() => setOpen(!open)}

    >

      <span>
        {children}
      </span>


      <ChevronDown
        className="accordion-icon"
      />


    </button>

  );

}







export function AccordionContent({

  children,
  open

}) {


  return (

    <div

      className={`accordion-content ${
        open ? "show" : ""
      }`}

    >

      <div className="accordion-content-inner">

        {children}

      </div>

    </div>

  );

}