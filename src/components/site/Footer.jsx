import { useState } from "react";

import {
  FaFacebook,
  FaInstagram,
  FaLinkedin
} from "react-icons/fa";

import {
  Send
} from "lucide-react";

import { toast } from "sonner";

import { clinic, services } from "../../lib/clinic";

import Logo from "./Logo";

import "../../styles/footer.css";



const quickLinks = [

  { label:"Why Lumina", href:"#why" },

  { label:"Our Doctors", href:"#doctors" },

  { label:"Technology", href:"#technology" },

  { label:"Smile Gallery", href:"#gallery" },

  { label:"Patient Stories", href:"#testimonials" },

  { label:"Contact", href:"#contact" },

];




export default function Footer(){


const [email,setEmail]=useState("");



function subscribe(e){

e.preventDefault();


if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){


toast.error(
"Please enter a valid email address."
);


return;

}



toast.success(
"You're subscribed. Welcome to Lumina."
);


setEmail("");

}




return (

<footer className="footer">


<div className="footer-glow glow-one"></div>

<div className="footer-glow glow-two"></div>
<div className="footer-container">
<div className="footer-grid">

{/* Brand */}
<div className="footer-brand">

  <div className="footer-brand-top">
    <Logo light className="footer-logo" />
  </div>
<p>
{clinic.tagline}
</p>

<div className="social-links">


{

[
  FaInstagram,
  FaFacebook,
  FaLinkedin
].map(
(Icon,index)=>(

<a

key={index}

href="#top"

aria-label={
["Instagram","Facebook","LinkedIn"][index]
}

>


<Icon/>
</a>
)
)
}
</div>
</div>


{/* Quick Links */}


<div className="footer-column">


<h3>
Quick Links
</h3>


<ul>


{

quickLinks.map(link=>(

<li key={link.href}>


<a href={link.href}>

{link.label}

</a>


</li>


))


}


</ul>


</div>








{/* Treatments */}


<div className="footer-column">


<h3>
Treatments
</h3>



<ul>


{

services.slice(0,6).map(service=>(


<li key={service.id}>


<a href="#services">

{service.name}

</a>


</li>


))


}


</ul>


</div>









{/* Newsletter */}


<div className="footer-column newsletter">


<h3>
Smile Letter
</h3>



<p>

Oral-health guidance from our specialists.
One thoughtful email a month.

</p>




<form onSubmit={subscribe}>


<input

type="email"

placeholder="you@email.com"

value={email}

onChange={
(e)=>setEmail(e.target.value)
}

/>



<button type="submit">


<Send/>


</button>


</form>




<p className="address">

{clinic.address}

</p>


</div>



</div>








{/* Bottom */}


<div className="footer-bottom">


<p>

© {new Date().getFullYear()} {clinic.name}.
All rights reserved.

</p>



<div>


<a href="#top">
Privacy Policy
</a>


<a href="#top">
Terms of Service
</a>


<a href="#contact">
{clinic.website}
</a>


</div>


</div>




</div>


</footer>


);


}