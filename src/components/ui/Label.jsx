import React from "react";
import "./label.css";


const Label = React.forwardRef(
  (
    {
      children,
      className = "",
      htmlFor,
      ...props
    },
    ref
  ) => {

    return (

      <label

        ref={ref}

        htmlFor={htmlFor}

        className={`ui-label ${className}`}

        {...props}

      >

        {children}

      </label>

    );

  }
);


Label.displayName = "Label";


export { Label };