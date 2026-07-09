import { useState, useEffect } from "react";
import {
  FaBrain,
  FaBars,
  FaTimes,
} from "react-icons/fa";


function Navbar() {

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {

    const handleScroll = () => {

      if(window.scrollY > 50){
        setScrolled(true);
      }else{
        setScrolled(false);
      }

    };


    window.addEventListener(
      "scroll",
      handleScroll
    );


    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  },[]);




  const scrollToSection = (id)=>{

    const section =
      document.getElementById(id);


    if(section){

      section.scrollIntoView({
        behavior:"smooth"
      });


      setActive(id);
      setOpen(false);

    }

  };





  const menu = [

{
  name:"Home",
  id:"home"
},

{
  name:"Dashboard",
  id:"dashboard"
},

{
  name:"Analysis",
  id:"analysis"
},

{
  name:"Insight",
  id:"hotelInsight"
},

{
  name:"About",
  id:"about"
},

];






return (

<header
className="
fixed
top-5
left-0
w-full
z-50
px-6
"
>


<nav
className={`
max-w-7xl
mx-auto
relative

flex
items-center
justify-between

px-7
py-3

rounded-[2rem]

border
border-white/50

backdrop-blur-2xl

transition-all
duration-500

${
scrolled

?

"bg-white/70 shadow-[0_20px_60px_rgba(72,116,173,0.35)]"

:

"bg-white/30 shadow-[0_15px_40px_rgba(72,116,173,0.2)]"

}

animate-[fadeDown_0.8s_ease]

`}
>




{/* LOGO */}


<button

onClick={()=>scrollToSection("home")}

className="
flex
items-center
gap-4
group
"

>



<div

className="
relative
w-14
h-14

rounded-2xl

bg-gradient-to-br
from-[#4874AD]
to-[#8CA9CF]

flex
items-center
justify-center

text-white
text-3xl

shadow-xl

transition-all
duration-500

group-hover:rotate-[15deg]
group-hover:scale-110

"

>



<div

className="
absolute
inset-0

rounded-2xl

bg-[#4874AD]

blur-xl

opacity-40

animate-pulse

"

/>



<FaBrain
className="
relative
z-10
"
/>



</div>





<div
className="text-left"
>


<h1

className="
text-3xl
font-black
tracking-wide
text-[#1F3555]

"

>

RHIVA

</h1>



<p

className="
hidden
md:block

text-xs
font-semibold

text-[#4874AD]

"

>

AI SENTIMENT ANALYSIS

</p>


</div>



</button>








{/* DESKTOP MENU */}



<ul

className="
hidden
lg:flex
items-center
gap-2

"

>


{

menu.map((item)=>(


<li

key={item.id}

className="
relative
"

>


<button

onClick={()=>scrollToSection(item.id)}

className={`
relative

px-6
py-3

rounded-2xl

font-semibold

overflow-hidden

transition-all
duration-300


group


${

active===item.id

?

"text-white"

:

"text-[#1F3555]"

}

`}

>



{/* ACTIVE BACKGROUND */}

{

active===item.id &&

<span

className="
absolute
inset-0

bg-gradient-to-r

from-[#4874AD]

to-[#688EC0]

rounded-2xl

animate-[scaleIn_0.3s_ease]

"

/>

}





{/* HOVER EFFECT */}

<span

className="
absolute
inset-0

bg-[#4874AD]/20

rounded-2xl

scale-0

group-hover:scale-100

transition-transform
duration-300

"

/>





<span

className="
relative
z-10

"

>

{item.name}

</span>



</button>


</li>


))

}


</ul>









{/* MOBILE BUTTON */}



<button

onClick={()=>setOpen(!open)}

className="
lg:hidden

w-12
h-12

rounded-xl

bg-gradient-to-br
from-[#4874AD]
to-[#688EC0]

text-white

flex
items-center
justify-center

text-xl

shadow-lg

hover:scale-110

transition

"

>


{

open

?

<FaTimes/>

:

<FaBars/>

}


</button>





</nav>









{/* MOBILE MENU */}



<div

className={`

lg:hidden

mt-4

rounded-3xl

bg-white/60

backdrop-blur-xl

border
border-white

shadow-xl

overflow-hidden

transition-all
duration-500


${

open

?

"max-h-96 opacity-100"

:

"max-h-0 opacity-0"

}

`}

>


<ul

className="
p-5
space-y-3

"

>


{

menu.map((item)=>(


<li
key={item.id}
>


<button

onClick={()=>scrollToSection(item.id)}

className="
w-full

text-left

px-5
py-3

rounded-xl

font-semibold

text-[#1F3555]

hover:bg-[#4874AD]

hover:text-white

hover:translate-x-2

transition-all

"

>

{item.name}

</button>


</li>


))


}


</ul>


</div>





</header>


);

}


export default Navbar;