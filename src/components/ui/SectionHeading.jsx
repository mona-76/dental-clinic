import "./sectionHeading.css";


export default function SectionHeading({

  eyebrow,

  title,

  highlight,

  description,

  align="left"

}) {


return (

<div className={`section-heading ${align}`}>



{
eyebrow && (

<p className="section-eyebrow">

{eyebrow}

</p>

)

}





<h2 className="section-title">


{title}


{" "}


{highlight && (

<span>

{highlight}

</span>

)}


</h2>





{
description && (

<p className="section-description">

{description}

</p>

)

}



</div>


);


}