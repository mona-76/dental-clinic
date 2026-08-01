import "./button.css";


export default function Button({

  children,

  variant="primary",

  size="medium",

  type="button",

  onClick,

  disabled=false,

  className=""

}) {


return (

<button

type={type}

className={`ui-button ${variant} ${size} ${className}`}

onClick={onClick}

disabled={disabled}

>


{children}


</button>


);


}