import {
  FaHotel,
  FaComments,
  FaSmileBeam,
  FaFrown,
  FaChartPie,
  FaChartLine,
  FaRobot,
  FaBrain,
  FaArrowUp,
} from "react-icons/fa";


function Dashboard() {


  const statistics = [
    {
      icon: <FaHotel />,
      title: "Total Hotel",
      value: "120",
      color: "text-[#4874AD]",
    },
    {
      icon: <FaComments />,
      title: "Total Review",
      value: "52K",
      color: "text-[#4874AD]",
    },
    {
      icon: <FaSmileBeam />,
      title: "Sentimen Positif",
      value: "82%",
      color: "text-green-500",
    },
    {
      icon: <FaFrown />,
      title: "Sentimen Negatif",
      value: "18%",
      color: "text-red-500",
    },
  ];



  const reviews = [
    {
      text:
      "Hotelnya sangat nyaman, bersih, pelayanan ramah, dan sarapan sangat lengkap.",
      label:"Positif",
      color:"bg-green-500",
    },
    {
      text:
      "Kebersihan kamar masih perlu ditingkatkan dan AC kurang dingin.",
      label:"Negatif",
      color:"bg-red-500",
    }
  ];



return (

<section
id="dashboard"
className="
relative
overflow-hidden
py-32
bg-gradient-to-br
from-[#F8FAFC]
via-[#D4DFED]
to-[#AFC5DF]
"
>


{/* Background */}

<div className="
absolute
w-[500px]
h-[500px]
bg-[#4874AD]/20
rounded-full
blur-[170px]
top-0
-left-40
"/>


<div className="
absolute
w-[500px]
h-[500px]
bg-blue-400/20
rounded-full
blur-[170px]
bottom-0
right-0
"/>




<div className="
relative
max-w-7xl
mx-auto
px-6
">



{/* HEADER */}


<div className="
text-center
mb-20
">


<div className="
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
">

<FaRobot/>

RHIVA AI DASHBOARD

</div>



<h1
className="
mt-8
text-5xl
md:text-6xl
font-black
leading-tight
text-[#1F3555]
"
>

Riau Hotel Intelligent

<br/>

<span className="text-[#4874AD]">
Visualization Analytics
</span>


</h1>



<p
className="
mt-6
max-w-4xl
mx-auto
text-lg
md:text-xl
text-slate-700
leading-relaxed
"
>

Dashboard analitik berbasis Artificial Intelligence
untuk memvisualisasikan hasil klasifikasi sentimen
ulasan hotel menggunakan IndoBERT.

</p>


</div>





{/* STATISTIC CARD */}


<div
className="
grid
sm:grid-cols-2
lg:grid-cols-4
gap-8
"
>


{
statistics.map((item,index)=>(


<div
key={index}
className="
group
bg-white/40
backdrop-blur-xl
border
border-white
rounded-[2rem]
p-8
shadow-xl
hover:-translate-y-3
transition-all
duration-300
"
>


<div
className={`
w-16
h-16
rounded-2xl
flex
items-center
justify-center
bg-white
shadow
text-3xl
${item.color}
group-hover:scale-110
transition
`}
>

{item.icon}

</div>



<h3 className="
mt-6
text-slate-600
font-semibold
">

{item.title}

</h3>



<h1 className={`
text-5xl
font-black
mt-3
${item.color}
`}>

{item.value}

</h1>


</div>


))
}


</div>







{/* AI OVERVIEW */}



<div
className="
grid
lg:grid-cols-3
gap-8
mt-14
"
>


<div
className="
lg:col-span-2
bg-white/40
backdrop-blur-xl
border
border-white
rounded-[2rem]
p-10
shadow-xl
"
>



<div className="
flex
items-center
gap-4
">

<div
className="
w-14
h-14
rounded-2xl
bg-[#4874AD]
flex
items-center
justify-center
text-white
"
>

<FaBrain size={28}/>

</div>


<h2 className="
text-3xl
font-black
text-[#1F3555]
">

AI Prediction Overview

</h2>


</div>




<div
className="
grid
md:grid-cols-2
gap-8
mt-10
"
>


<div
className="
bg-gradient-to-br
from-[#4874AD]/20
to-transparent
rounded-3xl
p-8
"
>


<FaRobot
size={45}
className="text-[#4874AD]"
/>


<h3 className="
mt-5
font-bold
text-xl
">

Akurasi Model

</h3>


<p
className="
text-5xl
font-black
text-[#4874AD]
mt-4
"
>

98.72%

</p>


<div className="
flex
items-center
gap-2
mt-3
text-green-600
font-semibold
">

<FaArrowUp/>

Excellent Performance

</div>


</div>




<div
className="
bg-gradient-to-br
from-[#4874AD]/20
to-transparent
rounded-3xl
p-8
"
>


<FaChartLine
size={45}
className="text-[#4874AD]"
/>


<h3 className="
mt-5
font-bold
text-xl
">

Prediksi Hari Ini

</h3>


<p
className="
text-5xl
font-black
text-[#4874AD]
mt-4
"
>

1.245

</p>


</div>



</div>



</div>








{/* DISTRIBUSI */}



<div
className="
bg-white/40
backdrop-blur-xl
border
border-white
rounded-[2rem]
shadow-xl
p-10
text-center
"
>


<div className="
w-28
h-28
mx-auto
rounded-full
bg-[#4874AD]/10
flex
items-center
justify-center
"
>

<FaChartPie
size={70}
className="text-[#4874AD]"
/>


</div>


<h2 className="
text-2xl
font-black
mt-8
text-[#1F3555]
">

Distribusi Sentimen

</h2>



<div className="
mt-8
space-y-5
text-left
">


{
[
["Positif","82%","bg-green-500"],
["Netral","5%","bg-yellow-500"],
["Negatif","18%","bg-red-500"]
]
.map((item,index)=>(

<div key={index}>


<div className="
flex
justify-between
mb-2
font-semibold
">

<span>
{item[0]}
</span>

<span>
{item[1]}
</span>

</div>


<div className="
h-3
bg-gray-200
rounded-full
overflow-hidden
">


<div
className={`
h-full
${item[2]}
rounded-full
`}
style={{
width:item[1]
}}
/>


</div>



</div>


))
}



</div>



</div>


</div>








{/* REVIEW */}


<div
className="
mt-14
bg-white/40
backdrop-blur-xl
border
border-white
rounded-[2rem]
shadow-xl
p-10
"
>


<h2
className="
text-3xl
font-black
text-[#1F3555]
mb-8
"
>

Latest Hotel Review

</h2>



<div className="
grid
md:grid-cols-2
gap-8
">


{
reviews.map((review,index)=>(


<div
key={index}
className="
bg-white
rounded-3xl
p-8
shadow
hover:shadow-xl
transition
"
>


<p className="
italic
text-slate-700
leading-8
">

"{review.text}"

</p>



<span
className={`
inline-block
mt-6
px-5
py-2
rounded-full
text-white
font-bold
${review.color}
`}
>

{review.label}

</span>


</div>


))
}



</div>


</div>




</div>


</section>


)

}


export default Dashboard;