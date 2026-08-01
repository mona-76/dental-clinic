import {  useMemo, useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Stethoscope,
  User,
} from "lucide-react";

import { toast } from "sonner";

import "../../styles/bookingWizard.css";

import Reveal from "../motion/Reveal";
import SectionHeading from "../ui/SectionHeading";

import { services, timeSlots, clinic } from "../../lib/clinic";
import { doctors } from "../../lib/doctors";
import { createAppointment } from "../../lib/api";



const steps = [
  {
    label: "Service",
    icon: Stethoscope,
  },
  {
    label: "Doctor",
    icon: User,
  },
  {
    label: "Date",
    icon: CalendarDays,
  },
  {
    label: "Time",
    icon: Clock,
  },
  {
    label: "Details",
    icon: Check,
  },
];

function upcomingDates(count = 10) {
  const out = [];
  const cursor = new Date();
  for(let i = 0; i < count; i++){
    const d = new Date(cursor);
    d.setDate(cursor.getDate() + i + 1);
    out.push({
      iso:d.toISOString().slice(0,10),
      day:d.toLocaleDateString(
        "en-IN",
        {
          weekday:"short"
        }
      ),
      date:d.toLocaleDateString(
        "en-IN",
        {
          day:"2-digit"
        }
      ),
      month:d.toLocaleDateString(
        "en-IN",
        {
          month:"short"
        }
      ),
      closed:d.getDay() === 0,
    });
  }
  return out;
}

function BookingWizard({ selection = {} }) {

  const dates = useMemo(
    ()=>upcomingDates(),
    []
  );
  const [step,setStep] = useState(
  selection?.doctorId 
    ? 2 
    : selection?.serviceId 
      ? 1 
      : 0
);
const [serviceId,setServiceId] = useState(
  selection?.serviceId
);


const [doctorId,setDoctorId] = useState(
  selection?.doctorId
);
  const [date,setDate] = useState();
  const [time,setTime] = useState();
  const [form,setForm] = useState({
    fullName:"",
    phone:"",
    email:"",
    notes:""
  });
  const [errors,setErrors] = useState({});
  const [submitting,setSubmitting] = useState(false);
  const [confirmation,setConfirmation] = useState(null);
 
  const canContinue = [
    Boolean(serviceId),
    Boolean(doctorId),
    Boolean(date),
    Boolean(time),
    true
  ][step];
  const validateDetails = ()=>{
    const next={};
    if(form.fullName.trim().length < 3)
      next.fullName =
      "Please enter your full name.";
    if(!/^[+\d][\d\s-]{8,15}$/.test(form.phone.trim()))
      next.phone =
      "Enter a valid contact number.";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email =
      "Enter a valid email address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async ()=>{
    if(
      !validateDetails()
      ||
      !serviceId
      ||
      !doctorId
      ||
      !date
      ||
      !time
    )
      return;
    setSubmitting(true);
    try{
      const response = await createAppointment({
        serviceId,
        doctorId,
        date,
        time,
        fullName:form.fullName.trim(),
        phone:form.phone.trim(),
        email:form.email.trim(),
        notes:
        form.notes.trim()
        ||
        undefined,
      });
      setConfirmation(response);
      toast.success(
        "Appointment confirmed",
        {
          description:
          `Reference ${response.reference} · we have emailed your details.`
        }
      );
    }

    catch{
      toast.error(
        "We couldn't confirm that slot. Please try again."
      );
    }
    finally{
      setSubmitting(false);
    }
  };
  const reset = ()=>{
    setConfirmation(null);
    setStep(0);
    setServiceId(undefined);
    setDoctorId(undefined);
    setDate(undefined);
    setTime(undefined);
    setForm({
      fullName:"",
      phone:"",
      email:"",
      notes:""
    });
    setErrors({});
  };
  const chosenService =
    services.find(
      (s)=>s.id===serviceId
    );
  const chosenDoctor =
    doctors.find(
      (d)=>d.id===doctorId
    );

  return (

<section
 id="booking"
 className="booking-section"
>


<div className="booking-container">
<Reveal>

<SectionHeading

 eyebrow="Appointments"

 title="Reserve your chair in"

 highlight="under a minute."

 description="Choose a treatment, pick your specialist, and we will confirm instantly. No queues, no call-backs."

/>

</Reveal>
<Reveal delay={100}>
<div className="booking-card">
{
confirmation ? (
<div className="booking-confirmation">
<div className="confirmation-icon">
<CheckCircle2 size={42}/>
</div>
<h3>
Your appointment is confirmed
</h3>
<p>
Reference {" "}
<strong>
 {confirmation.reference}
</strong>
</p>
<dl className="confirmation-details">
{
[

["Treatment",chosenService?.name],

["Specialist",chosenDoctor?.name],


[
"When",

`${new Date(
confirmation.request.date
).toLocaleDateString(
"en-IN",
{
weekday:"long",
day:"numeric",
month:"long"
}
)} · ${confirmation.request.time}`

],


["Where",clinic.address]


].map(([label,value])=>(

<div key={label}>

<dt>{label}</dt>

<dd>{value}</dd>

</div>

))

}


</dl>



<button
className="outline-btn"
onClick={reset}
>

Book another appointment

</button>



</div>


) : (


<>
  
{/* =========================
    PROGRESS STEPS
========================= */}

<div className="booking-progress">


{
steps.map((item,index)=>{

const Icon = item.icon;

const done = index < step;

const active = index === step;


return (

<div
className="booking-step-wrapper"
key={item.label}
>


<div className="booking-step">


<span
className={

`
booking-step-icon
${done ? "done":""}
${active ? "active":""}

`

}
>


{
done ?

<Check size={16}/>

:

<Icon size={16}/>

}


</span>


<span
className={
`
booking-step-label
${active ? "active":""}
`
}
>

{item.label}

</span>


</div>




{
index < steps.length-1 &&

<div className="booking-progress-line">

<div
style={{
width: done ? "100%" : "0%"
}}
></div>


</div>

}

</div>
)
})
}
</div>

{/* =========================
    STEP CONTENT
========================= */}



<div className="booking-content">





{/* SERVICE SELECT */}

{
step === 0 &&


<div className="service-grid">


{
services.map((service)=>(


<button

key={service.id}

className={

`
service-card
${serviceId===service.id ? "selected":""}

`

}


onClick={()=>{

setServiceId(service.id);

setStep(1);

}}

>


<h4>

{service.name}

</h4>


<p>

{service.duration}

&nbsp; · &nbsp;

from {service.price}

</p>


</button>


))


}



</div>


}









{/* DOCTOR SELECT */}


{
step === 1 &&



<div className="doctor-grid">
  {doctors.map((doctor) => (
    <button
      key={doctor.id}
      className={`doctor-card ${
        doctorId === doctor.id ? "selected" : ""
      }`}
      onClick={() => {
        setDoctorId(doctor.id);
        setStep(2);
      }}
    >
      <div className="doctor-image">
        <img
          src={doctor.image}
          alt={doctor.name}
        />
      </div>

      <div className="doctor-info">
        <h3>{doctor.name}</h3>

        <span>{doctor.specialization}</span>
      </div>
    </button>
  ))}
</div>

}



{/* DATE SELECT */}



{
step === 2 &&


<div className="date-grid">


{


dates.map((item)=>(


<button


key={item.iso}
disabled={item.closed}
className={
`
date-card

${item.closed ? "disabled":""}

${date===item.iso ? "selected":""}

`

}


onClick={()=>{


setDate(item.iso);

setStep(3);


}}


>

 <span className="day">
    {item.day}
  </span>

  <strong className="date">
    {item.date}
  </strong>

  <small className="month">
    {item.month}
  </small>
{/* 
<span>

{item.day}

</span>


<strong>

{item.date}

</strong>


<small>

{item.month}

</small> */}


</button>


))


}


</div>


}

{/* TIME SELECT */}



{
step === 3 &&


<div className="time-grid">


{


timeSlots.map((slot,index)=>{


const unavailable =
index===2 || index===5;



return (


<button


key={slot}


disabled={unavailable}


className={

`
time-card

${unavailable ? "disabled":""}

${time===slot ? "selected":""}

`

}



onClick={()=>{


setTime(slot);

setStep(4);


}}


>


{slot}



{

unavailable &&

<span>

Booked

</span>


}



</button>


)


})


}


</div>


}



{/* =========================
    DETAILS FORM
========================= */}


{
step === 4 &&


<div className="details-grid">



<div className="booking-form">



{
[
{
key:"fullName",
label:"Full name",
placeholder:"Ananya Ramesh"
},

{
key:"phone",
label:"Phone",
placeholder:"+91 98765 43210"
},

{
key:"email",
label:"Email",
placeholder:"you@email.com"
}

].map((field)=>(


<div
className="form-group"
key={field.key}
>


<label htmlFor={field.key}>

{field.label}

</label>



<input

id={field.key}

value={form[field.key]}

placeholder={field.placeholder}


onChange={(e)=>

setForm((previous)=>({

...previous,

[field.key]:e.target.value

}))

}


className={
errors[field.key]
?
"error"
:
""
}


/>


{


errors[field.key] &&


<p className="form-error">

{errors[field.key]}

</p>


}


</div>


))


}






<div className="form-group">


<label htmlFor="notes">

Anything we should know?

<span>
(optional)
</span>


</label>


<textarea

id="notes"

rows="3"

value={form.notes}


onChange={(e)=>

setForm((previous)=>({

...previous,

notes:e.target.value

}))

}


/>


</div>



</div>










{/* APPOINTMENT SUMMARY */}


<aside className="booking-summary">


<p className="summary-title">

Your appointment

</p>



<dl>


<div>

<dt>
Treatment
</dt>

<dd>

{chosenService?.name || "—"}

</dd>


</div>



<div>

<dt>
Specialist
</dt>

<dd>

{chosenDoctor?.name || "—"}

</dd>


</div>




<div>

<dt>
Date
</dt>


<dd>


{

date

?

new Date(date).toLocaleDateString(
"en-IN",
{
weekday:"short",
day:"numeric",
month:"short"
}

)

:

"—"

}


</dd>


</div>




<div>

<dt>
Time
</dt>

<dd>

{time || "—"}

</dd>


</div>


</dl>




<p className="summary-note">

Free rescheduling up to 12 hours before your slot.
We will send confirmation to your email and phone.

</p>



</aside>



</div>


}





</div>







{/* =========================
    FOOTER BUTTONS
========================= */}



<div className="booking-footer">



<button

className="back-btn"


disabled={step===0}


onClick={()=>


setStep((current)=>

Math.max(
0,
current-1
)

)

}


>


<ArrowLeft size={16}/>


Back


</button>







<p className="step-info">


Step {step+1} of {steps.length}

&nbsp; · &nbsp;

{steps[step].label}


</p>







{


step < 4 ?



<button

className="continue-btn"


disabled={!canContinue}


onClick={()=>


setStep((current)=>

Math.min(
4,
current+1
)

)


}


>


Continue


<ArrowRight size={16}/>


</button>



:





<button

className="continue-btn"


disabled={submitting}


onClick={submit}


>



{

submitting ?


<>

<Loader2
size={16}
className="spin"
/>

Confirming...


</>


:


<>


Confirm Appointment


<Check size={16}/>


</>


}



</button>




}



</div>

</>


)

}



</div>


</Reveal>


</div>


</section>


);

}


export default BookingWizard;

