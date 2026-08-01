import React from "react";
import "./textarea.css";


const Textarea = React.forwardRef(
  (
    {
      className = "",
      ...props
    },
    ref
  ) => {

    return (

      <textarea

        ref={ref}

        className={`textarea ${className}`}

        {...props}

      />

    );

  }
);


Textarea.displayName = "Textarea";


export { Textarea };