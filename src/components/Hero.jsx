import {
  FaArrowRight,
  FaCheckCircle,
  FaSmileBeam,
  FaBrain,
  FaRobot,
  FaHotel,
} from "react-icons/fa";


function Hero() {


const scrollToSection = (id) => {

const section = document.getElementById(id);

if(section){

section.scrollIntoView({
behavior:"smooth"
});

}

};



return (
<section
id="home"
className="
scroll-mt-32
relative
overflow-hidden
bg-gradient-to-br
from-[#F8FAFC]
via-[#D4DFED]
to-[#8CA9CF]
pt-40
pb-32
"
>


{/* Background Glow */}

<div
className="
absolute
w-[650px]
h-[650px]
rounded-full
bg-[#4874AD]/20
blur-[180px]
- left-60
top-0
"
/>


<div
className="
absolute
w-[500px]
h-[500px]
rounded-full
bg-blue-400/20
blur-[170px]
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
grid
lg:grid-cols-2
gap-20
items-center
"
>





{/* LEFT CONTENT */}



<div>


<div
className="
inline-flex
items-center
gap-3
px-6
py-3
rounded-full
bg-white/50
border
border-white
backdrop-blur-xl
text-[#4874AD]
font-bold
shadow
"
>

<FaRobot/>

RHIVA • ARTIFICIAL INTELLIGENCE

</div>







<h1
className="
mt-8
text-5xl
md:text-7xl
font-black
leading-tight
text-[#1F3555]
"
>

Riau Hotel


<br/>


<span className="text-[#4874AD]">

Intelligent

</span>


<br/>


Visualization Analytics


</h1>







<p
className="
mt-8
max-w-xl
text-lg
md:text-xl
leading-9
text-slate-700
"
>

RHIVA merupakan sistem berbasis Artificial Intelligence
yang dirancang untuk menganalisis sentimen ulasan hotel
di Provinsi Riau menggunakan teknologi Deep Learning
IndoBERT.


</p>





<p
className="
mt-5
text-lg
text-slate-600
leading-8
"
>

Membantu memahami pengalaman pelanggan melalui
visualisasi data dan analisis sentimen yang informatif.

</p>







{/* BUTTON */}



<div
className="
flex
flex-wrap
gap-5
mt-10
"
>


<button
onClick={()=>scrollToSection("analysis")}
className="
px-8
py-4
rounded-2xl
bg-gradient-to-r
from-[#4874AD]
to-[#355D8D]
text-white
font-bold
flex
items-center
gap-3
shadow-xl
hover:scale-105
transition
"
>

Mulai Analisis

<FaArrowRight/>

</button>





<button
onClick={()=>scrollToSection("about")}
className="
px-8
py-4
rounded-2xl
border-2
border-[#4874AD]
text-[#4874AD]
font-bold
hover:bg-[#4874AD]
hover:text-white
transition
"
>

Pelajari RHIVA

</button>



</div>








{/* FEATURE CHECK */}



<div
className="
flex
flex-wrap
gap-8
mt-12
text-[#1F3555]
"
>


<div
className="
flex
items-center
gap-3
"
>

<FaCheckCircle
className="text-[#4874AD]"
/>

AI Based System

</div>




<div
className="
flex
items-center
gap-3
"
>

<FaCheckCircle
className="text-[#4874AD]"
/>

Sentiment Analysis

</div>




<div
className="
flex
items-center
gap-3
"
>

<FaCheckCircle
className="text-[#4874AD]"
/>

Hotel Insight

</div>



</div>



</div>









{/* RIGHT AI VISUAL */}



<div
className="
flex
justify-center
"
>



<div
className="
relative
w-full
max-w-md
"
>





{/* Floating Icon */}

<div
className="
absolute
-top-8
-right-8
w-20
h-20
rounded-3xl
bg-white
shadow-xl
flex
items-center
justify-center
text-[#4874AD]
text-3xl
animate-bounce
"
>

<FaBrain/>

</div>







<div
className="
bg-white/40
backdrop-blur-2xl
border
border-white
rounded-[3rem]
p-10
shadow-2xl
"
>





<div
className="
flex
justify-center
"
>


<div
className="
w-32
h-32
rounded-full
bg-gradient-to-br
from-[#4874AD]
to-[#8CA9CF]
flex
items-center
justify-center
text-white
text-6xl
shadow-xl
"
>

<FaSmileBeam/>

</div>


</div>







<h2
className="
text-center
mt-8
text-4xl
font-black
text-[#1F3555]
"
>

AI SENTIMENT

</h2>






<p
className="
text-center
mt-4
text-slate-700
leading-8
"
>

Analisis otomatis terhadap ulasan hotel
untuk mengetahui persepsi pelanggan.

</p>







<div
className="
mt-8
bg-white
rounded-3xl
p-6
shadow-lg
"
>


<div
className="
flex
items-center
gap-3
text-[#4874AD]
font-bold
mb-4
"
>

<FaHotel/>

Hotel Review

</div>



<p
className="
italic
text-slate-700
leading-8
"
>

"Pelayanan sangat baik,
kamar bersih,
dan pengalaman menginap menyenangkan."

</p>




<div
className="
mt-5
inline-flex
px-5
py-2
rounded-full
bg-green-500
text-white
font-bold
"
>

Positive Sentiment

</div>



</div>





<div
className="
grid
grid-cols-2
gap-5
mt-8
"
>


<div
className="
bg-white/60
rounded-2xl
p-5
text-center
"
>

<FaRobot
className="
mx-auto
text-[#4874AD]
text-3xl
"
/>

<p className="
font-bold
mt-2
">

AI Powered

</p>


</div>



<div
className="
bg-white/60
rounded-2xl
p-5
text-center
"
>

<FaBrain
className="
mx-auto
text-[#4874AD]
text-3xl
"
/>


<p className="
font-bold
mt-2
">

Deep Learning

</p>


</div>



</div>




</div>



</div>


</div>






</div>


</section>

);

}


export default Hero;