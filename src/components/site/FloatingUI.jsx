import { useEffect, useState } from "react";

import {
  ArrowUp,
  CalendarPlus,
  MessageCircle
} from "lucide-react";


import { clinic } from "../../lib/clinic";

import "../../styles/floatingUI.css";



export function ScrollProgress(){


const [progress,setProgress]=useState(0);



useEffect(()=>{


const onScroll=()=>{


const height =
document.documentElement.scrollHeight -
window.innerHeight;



setProgress(
height > 0
? (window.scrollY / height) * 100
: 0
);


};



onScroll();


window.addEventListener(
"scroll",
onScroll,
{
passive:true
}
);



return ()=>{


window.removeEventListener(
"scroll",
onScroll
);


};


},[]);




return (

<div className="scroll-progress">


<div

className="scroll-progress-bar"

style={{
width:`${progress}%`
}}


/>


</div>

);


}







export function FloatingActions(){


const [visible,setVisible]=useState(false);



useEffect(()=>{


const onScroll=()=>{


setVisible(
window.scrollY > 700
);


};



onScroll();


window.addEventListener(
"scroll",
onScroll,
{
passive:true
}
);



return ()=>{


window.removeEventListener(
"scroll",
onScroll
);


};


},[]);





return (


<div className="floating-actions">



<button

className={
`float-btn back-top 
${visible ? "show":""}`
}

onClick={()=>


window.scrollTo({

top:0,

behavior:"smooth"

})


}

aria-label="Back to top"

>


<ArrowUp/>


</button>







<a

href={`https://wa.me/${clinic.whatsapp}`}

target="_blank"

rel="noreferrer"

aria-label="Chat on WhatsApp"

className="float-btn whatsapp-btn"

>


<MessageCircle/>


</a>








<a

href="#booking"

className={
`mobile-book-btn
${visible ? "show":""}`
}


>


<CalendarPlus/>

Book


</a>



</div>


);


}