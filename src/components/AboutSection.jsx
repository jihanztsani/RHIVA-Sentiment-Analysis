import {
  FaBrain,
  FaRobot,
  FaServer,
  FaCode,
  FaKeyboard,
  FaCogs,
  FaChartLine,
  FaProjectDiagram,
  FaUsers,
} from "react-icons/fa";


function About() {


  const technologies = [
    {
      icon: <FaBrain size={38}/>,
      title:"IndoBERT",
      desc:"Model Transformer berbasis Deep Learning untuk melakukan klasifikasi sentimen ulasan hotel berbahasa Indonesia."
    },

    {
      icon:<FaRobot size={38}/>,
      title:"Artificial Intelligence",
      desc:"Teknologi AI yang digunakan untuk melakukan prediksi sentimen secara otomatis."
    },

    {
      icon:<FaServer size={38}/>,
      title:"Flask REST API",
      desc:"Backend API yang menghubungkan model AI dengan aplikasi web RHIVA."
    },

    {
      icon:<FaCode size={38}/>,
      title:"React & Tailwind",
      desc:"Frontend modern dengan tampilan responsif, interaktif, dan user friendly."
    },
  ];



  const workflow = [

    {
      icon:<FaKeyboard/>,
      title:"Input Review",
      desc:"Pengguna memasukkan ulasan hotel yang ingin dianalisis."
    },

    {
      icon:<FaCogs/>,
      title:"Preprocessing",
      desc:"Data teks dibersihkan dan dipersiapkan sebelum masuk model."
    },

    {
      icon:<FaBrain/>,
      title:"IndoBERT Model",
      desc:"Model Deep Learning melakukan proses klasifikasi sentimen."
    },

    {
      icon:<FaChartLine/>,
      title:"Prediction",
      desc:"Sistem menghasilkan sentimen positif, netral, atau negatif."
    },

    {
      icon:<FaProjectDiagram/>,
      title:"Visualization",
      desc:"Hasil analisis ditampilkan melalui dashboard RHIVA."
    },

  ];



  return (

<section
id="about"
className="
relative
overflow-hidden
py-32
px-6
bg-gradient-to-b
from-[#F8FAFC]
via-[#D4DFED]
to-[#B0C4DE]
"
>


{/* Glow */}

<div
className="
absolute
w-[500px]
h-[500px]
rounded-full
bg-[#4874AD]/20
blur-[180px]
left-0
top-20
"
/>


<div
className="
absolute
w-[500px]
h-[500px]
rounded-full
bg-[#688EC0]/20
blur-[180px]
right-0
bottom-0
"
/>



<div
className="
max-w-7xl
mx-auto
relative
z-10
"
>



{/* HEADER */}

<div className="text-center">


<span
className="
px-6
py-2
rounded-full
bg-white/40
border
border-white
text-[#4874AD]
font-bold
"
>
ABOUT RHIVA
</span>



<h1
className="
text-5xl
lg:text-6xl
font-black
mt-8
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
max-w-4xl
mx-auto
mt-8
text-xl
leading-9
text-slate-700
"
>

RHIVA merupakan sistem berbasis Artificial Intelligence
yang memanfaatkan model Deep Learning IndoBERT untuk
menganalisis sentimen ulasan hotel di Provinsi Riau
dan memberikan insight mengenai pengalaman pelanggan.

</p>


</div>







{/* TECHNOLOGY */}


<div className="mt-24">


<h2
className="
text-center
text-4xl
font-black
text-[#1F3555]
"
>

Teknologi yang Digunakan

</h2>



<div
className="
grid
md:grid-cols-2
lg:grid-cols-4
gap-8
mt-14
"
>


{
technologies.map((item,index)=>(


<div
key={index}
className="
bg-white/40
backdrop-blur-xl
border
border-white
rounded-3xl
p-8
shadow-xl
hover:-translate-y-3
hover:shadow-2xl
transition-all
duration-300
"
>


<div
className="
w-20
h-20
rounded-2xl
bg-gradient-to-br
from-[#4874AD]
to-[#8CA9CF]
text-white
flex
items-center
justify-center
"
>

{item.icon}

</div>



<h3
className="
text-2xl
font-bold
mt-6
text-[#1F3555]
"
>

{item.title}

</h3>



<p
className="
mt-4
text-slate-700
leading-8
"
>

{item.desc}

</p>


</div>


))
}



</div>


</div>









{/* WORKFLOW */}



<div className="mt-32">


<h2
className="
text-center
text-5xl
font-black
text-[#1F3555]
"
>

Alur Kerja RHIVA

</h2>


<p
className="
max-w-3xl
mx-auto
text-center
mt-6
text-slate-700
text-lg
leading-8
"
>

Proses analisis dimulai dari input ulasan pengguna,
kemudian diproses menggunakan model IndoBERT hingga
menghasilkan visualisasi sentimen.

</p>




<div
className="
grid
lg:grid-cols-5
md:grid-cols-2
gap-8
mt-16
"
>


{
workflow.map((item,index)=>(


<div
key={index}
className="
relative
bg-white/40
backdrop-blur-xl
border
border-white
rounded-3xl
p-8
text-center
shadow-xl
hover:-translate-y-3
transition
"
>


<div
className="
absolute
right-5
top-4
text-5xl
font-black
text-[#4874AD]/10
"
>

0{index+1}

</div>




<div
className="
w-20
h-20
mx-auto
rounded-full
bg-gradient-to-br
from-[#4874AD]
to-[#8CA9CF]
text-white
flex
items-center
justify-center
text-3xl
"
>

{item.icon}

</div>




<h3
className="
mt-6
text-xl
font-bold
text-[#1F3555]
"
>

{item.title}

</h3>



<p
className="
mt-4
text-slate-700
leading-7
"
>

{item.desc}

</p>



</div>


))
}



</div>


</div>









{/* DEVELOPER */}


<div
className="
mt-28
bg-white/40
backdrop-blur-xl
border
border-white
rounded-3xl
p-10
text-center
shadow-xl
"
>


<div
className="
flex
justify-center
text-[#4874AD]
text-5xl
"
>

<FaUsers/>

</div>


<h2
className="
text-3xl
font-black
mt-5
text-[#1F3555]
"
>

Project Developer

</h2>


<p
className="
mt-5
text-lg
text-slate-700
"
>

RHIVA dikembangkan oleh:

</p>



<div
className="
flex
flex-wrap
justify-center
gap-5
mt-8
"
>

{
[
"Jihanz Fairuz Tsani",
"Harel Surya Darma",
"Tasya Berliana"
].map((name,index)=>(


<div
key={index}
className="
px-8
py-4
rounded-2xl
bg-[#4874AD]
text-white
font-bold
shadow-lg
hover:scale-105
transition
"
>

{name}

</div>


))
}


</div>


</div>





</div>


</section>


  );

}


export default About;