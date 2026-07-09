import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowUp,
  FaBrain,
  FaRobot,
  FaChartLine,
  FaUserGraduate,
  FaChartPie,
} from "react-icons/fa";


function Footer(){


const scrollTop = ()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};



const scrollToSection=(id)=>{


const section=document.getElementById(id);


if(section){

section.scrollIntoView({

behavior:"smooth"

});

}


};





const developers=[

"Jihanz Fairuz Tsani",

"Harel Surya Darma",

"Tasya Berliana"

];





const navigation=[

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





return(


<footer

className="
relative
overflow-hidden
bg-gradient-to-br
from-[#172B4D]
via-[#4874AD]
to-[#688EC0]
text-white
mt-20
"

>



{/* GLOW */}


<div

className="
absolute
w-[550px]
h-[550px]
rounded-full
bg-white/10
blur-[180px]
-left-52
top-0
"

/>



<div

className="
absolute
w-[500px]
h-[500px]
rounded-full
bg-white/10
blur-[180px]
right-0
bottom-0
"

/>







<div

className="
relative
max-w-7xl
mx-auto
px-6
py-20
"

>




<div

className="
grid
lg:grid-cols-4
md:grid-cols-2
gap-12
"

>





{/* BRAND */}


<div>


<div

className="
flex
items-center
gap-4
"

>


<div

className="
relative
w-16
h-16
rounded-2xl
bg-white/20
backdrop-blur-xl
flex
items-center
justify-center
text-3xl
shadow-xl
hover:rotate-12
transition
duration-500
"

>

<FaRobot/>

</div>




<div>


<h2

className="
text-4xl
font-black
tracking-wide
"

>

RHIVA

</h2>



<p

className="
text-blue-100
text-sm
"

>

AI Sentiment Analytics

</p>



</div>



</div>







<p

className="
mt-6
leading-8
text-blue-100
"

>


<strong className="text-white">

RHIVA

</strong>

&nbsp;

(Riau Hotel Intelligent Visualization Analytics)

merupakan platform berbasis Artificial Intelligence

dengan model Deep Learning IndoBERT untuk

menganalisis sentimen ulasan hotel di Provinsi Riau.





</p>



</div>









{/* NAVIGATION */}



<div>


<h3

className="
text-2xl
font-bold
mb-6
"

>

Navigasi

</h3>




<ul

className="
space-y-4
text-blue-100
"

>


{

navigation.map((item,index)=>(


<li key={index}>


<button

onClick={()=>scrollToSection(item.id)}

className="
flex
items-center
gap-2
hover:text-white
hover:translate-x-3
transition-all
duration-300
"

>


<span>

→

</span>


{item.name}


</button>


</li>


))


}



</ul>



</div>









{/* TECHNOLOGY */}



<div>


<h3

className="
text-2xl
font-bold
mb-6
"

>

Teknologi

</h3>



<div

className="
space-y-5
text-blue-100
"

>


<div

className="
flex
items-center
gap-3
hover:translate-x-2
transition
"

>

<FaBrain/>

Deep Learning IndoBERT

</div>




<div

className="
flex
items-center
gap-3
hover:translate-x-2
transition
"

>

<FaRobot/>

Artificial Intelligence

</div>




<div

className="
flex
items-center
gap-3
hover:translate-x-2
transition
"

>

<FaChartLine/>

Sentiment Analysis

</div>




<div

className="
flex
items-center
gap-3
hover:translate-x-2
transition
"

>

<FaChartPie/>

Hotel Insight Analytics

</div>



</div>



</div>









{/* DEVELOPER */}



<div>


<h3

className="
text-2xl
font-bold
mb-6
"

>

Developer Team

</h3>




<div

className="
space-y-4
"

>


{

developers.map((dev,index)=>(


<div

key={index}

className="
flex
items-center
gap-3
bg-white/10
rounded-2xl
px-5
py-4
backdrop-blur-xl
hover:bg-white/20
hover:translate-x-2
transition-all
"

>


<FaUserGraduate

className="
text-xl
text-blue-100
"

/>


<span>

{dev}

</span>


</div>



))


}


</div>









<div

className="
mt-7
space-y-4
text-blue-100
"

>


<div

className="
flex
items-center
gap-3
"

>

<FaEnvelope/>

rhiva.project@email.com

</div>





<div

className="
flex
items-center
gap-3
"

>

<FaMapMarkerAlt/>

Pekanbaru, Riau

</div>



</div>





</div>






</div>









{/* COPYRIGHT */}



<div

className="
border-t
border-white/20
mt-16
pt-8
flex
flex-col
md:flex-row
justify-between
items-center
gap-6
"

>




<div>


<h3

className="
text-2xl
font-black
"

>

RHIVA

</h3>



<p

className="
text-blue-100
mt-2
text-sm
"

>


© 2026 RHIVA —

Developed by

<strong>

 Jihanz Fairuz Tsani,

 Harel Surya Darma

 & Tasya Berliana

</strong>



</p>


</div>








<button

onClick={scrollTop}

className="
w-14
h-14
rounded-full
bg-white
text-[#4874AD]
flex
items-center
justify-center
shadow-xl
hover:scale-110
hover:-translate-y-2
hover:rotate-12
transition-all
duration-500
"

>

<FaArrowUp/>

</button>





</div>







</div>



</footer>



);


}


export default Footer;