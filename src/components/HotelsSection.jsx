import {
FaHotel,
FaStar,
FaChartLine
} from "react-icons/fa";


function HotelsSection(){


const hotels=[

{
name:"Hotel Aryaduta Pekanbaru",
review:"1.245 Review",
sentiment:"Positif",
score:"86%"
},

{
name:"Grand Jatra Hotel",
review:"980 Review",
sentiment:"Positif",
score:"78%"
},

{
name:"Novotel Pekanbaru",
review:"760 Review",
sentiment:"Netral",
score:"65%"
}

];



return(

<section

id="hotels"

className="
scroll-mt-32
py-32
bg-gradient-to-b
from-[#D4DFED]
to-[#F8FAFC]
"

>


<div
className="
max-w-7xl
mx-auto
px-6
"

>


<div className="text-center mb-16">


<h1
className="
text-5xl
font-black
text-[#1F3555]
"
>

Hotel Sentiment Explorer

</h1>


<p
className="
mt-5
text-slate-600
"
>

Informasi hotel berdasarkan hasil analisis sentimen RHIVA

</p>


</div>





<div
className="
grid
md:grid-cols-3
gap-8
"

>


{

hotels.map((hotel,index)=>(


<div

key={index}

className="
bg-white/50
backdrop-blur-xl
rounded-3xl
p-8
shadow-xl
border
border-white
hover:-translate-y-3
transition
"

>


<FaHotel
className="
text-[#4874AD]
text-4xl
"
/>



<h2
className="
text-2xl
font-bold
mt-5
text-[#1F3555]
"
>

{hotel.name}

</h2>



<p className="mt-3 text-slate-600">

{hotel.review}

</p>




<div className="
flex
items-center
gap-3
mt-5
">

<FaChartLine className="text-[#4874AD]"/>

<span className="font-bold">

{hotel.score}

</span>


</div>




<div
className="
mt-5
inline-block
px-5
py-2
rounded-full
bg-green-500
text-white
font-bold
"
>

{hotel.sentiment}

</div>



</div>


))


}


</div>


</div>


</section>


)

}


export default HotelsSection;