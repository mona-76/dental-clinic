import React from "react";
import "./input.css";


const Input = React.forwardRef(
  (
    {
      className = "",
      type = "text",
      ...props
    },
    ref
  ) => {

    return (

      <input

        type={type}

        ref={ref}

        className={`input ${className}`}

        {...props}

      />

    );

  }
);


Input.displayName = "Input";


export { Input };