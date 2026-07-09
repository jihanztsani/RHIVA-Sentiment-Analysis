import { useEffect, useState } from "react";
import Papa from "papaparse";

import {
  FaHotel,
  FaStar,
  FaThumbsUp,
  FaThumbsDown,
  FaChartBar,
} from "react-icons/fa";



function HotelInsight(){


const [hotels,setHotels] = useState([]);

const [selected,setSelected] = useState("");





// LOAD CSV

useEffect(()=>{


Papa.parse("/data/hotel_reviews.csv",{

download:true,

header:true,


complete:(result)=>{


const cleanData = result.data.filter(
(item)=>item.title && item.text
);



setHotels(cleanData);



if(cleanData.length > 0){

setSelected(cleanData[0].title);

}



}


});


},[]);






// HOTEL TERPILIH


const hotelData = hotels.filter(
item=>item.title === selected
);





// DATA HOTEL



const totalReview = hotelData.length;



const avgRating =
hotelData.length
?
(
hotelData.reduce(
(sum,item)=>sum + Number(item.stars),
0
)
/hotelData.length
).toFixed(1)
:
0;





const positive =
hotelData.filter(
item=>Number(item.stars)>=4
).length;



const negative =
hotelData.filter(
item=>Number(item.stars)<=2
).length;







// ANALISIS KELEBIHAN

const positiveWords=[
"bagus",
"nyaman",
"bersih",
"ramah",
"mantap",
"lengkap",
"strategis",
"puas"
];



const negativeWords=[
"rusak",
"kotor",
"kurang",
"buruk",
"lama",
"tidak",
"jelek",
"sempit"
];





const getInsight=(words)=>{


let result=[];


hotelData.forEach(item=>{


words.forEach(word=>{


if(
item.text
.toLowerCase()
.includes(word)
)

{

result.push(word);

}


});


});



return [...new Set(result)];

};





const advantages =
getInsight(positiveWords);



const disadvantages =
getInsight(negativeWords);










// PERBANDINGAN HOTEL


const comparison = Object.values(

hotels.reduce((acc,item)=>{


if(!acc[item.title]){

acc[item.title]={
name:item.title,
total:0,
rating:0
};

}



acc[item.title].total++;

acc[item.title].rating += Number(item.stars);



return acc;



},{}) 


)
.map(item=>({

...item,

avg:
(item.rating/item.total)
.toFixed(1)


}))


.sort(
(a,b)=>Number(b.avg)-Number(a.avg)
)

.slice(0,8);








return (


<section

id="hotelInsight"

className="
py-28
bg-gradient-to-b
from-[#F8FAFC]
to-[#D4DFED]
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

Hotel Insight

</h1>



<p

className="
mt-5
text-xl
text-slate-600
"

>

Analisis otomatis berdasarkan ulasan pelanggan hotel

</p>


</div>








{/* SELECT */}



<div

className="
bg-white/50
backdrop-blur-xl
rounded-3xl
p-8
shadow-xl
mb-12
"

>


<h3

className="
font-bold
text-xl
text-[#1F3555]
"

>

Pilih Hotel

</h3>



<select

value={selected}

onChange={(e)=>setSelected(e.target.value)}

className="
mt-5
w-full
p-4
rounded-xl
border
bg-white
"

>


{

[...new Set(
hotels.map(
item=>item.title
)
)]

.map(item=>(


<option
key={item}
>

{item}

</option>


))


}



</select>


</div>









{/* TOP SUMMARY */}


<div

className="
grid
md:grid-cols-3
gap-8
"

>


<div className="bg-white rounded-3xl p-8 shadow-xl">


<FaHotel className="text-4xl text-[#4874AD]"/>


<p className="mt-5 text-slate-500">

Total Review

</p>


<h2 className="text-5xl font-black text-[#1F3555]">

{totalReview}

</h2>


</div>





<div className="bg-white rounded-3xl p-8 shadow-xl">


<FaStar className="text-4xl text-yellow-500"/>


<p className="mt-5 text-slate-500">

Rating

</p>


<h2 className="text-5xl font-black">

{avgRating}

</h2>


</div>






<div className="bg-white rounded-3xl p-8 shadow-xl">


<FaChartBar className="text-4xl text-green-500"/>


<p className="mt-5 text-slate-500">

Sentimen Positif

</p>


<h2 className="text-5xl font-black text-green-500">


{
totalReview
?
((positive/totalReview)*100).toFixed(0)
:
0
}

%


</h2>


</div>



</div>









{/* KELEBIHAN KEKURANGAN */}



<div

className="
grid
md:grid-cols-2
gap-8
mt-12
"

>


<div className="bg-white rounded-3xl p-8 shadow-xl">


<div className="flex gap-3 items-center text-green-600 text-2xl font-bold">

<FaThumbsUp/>

Kelebihan

</div>



<ul className="mt-6 space-y-3">


{

advantages.length

?

advantages.map((item,index)=>(

<li key={index}>
✓ Banyak ulasan tentang {item}
</li>

))

:

<li>
✓ Belum ditemukan pola positif
</li>

}


</ul>


</div>








<div className="bg-white rounded-3xl p-8 shadow-xl">


<div className="flex gap-3 items-center text-red-500 text-2xl font-bold">

<FaThumbsDown/>

Kekurangan

</div>



<ul className="mt-6 space-y-3">


{

disadvantages.length

?

disadvantages.map((item,index)=>(

<li key={index}>
✕ Keluhan terkait {item}
</li>

))


:

<li>
✕ Tidak ditemukan keluhan dominan
</li>


}


</ul>


</div>




</div>









{/* COMPARISON */}


<div className="mt-14 bg-white rounded-3xl p-10 shadow-xl">


<h2 className="text-3xl font-black text-[#1F3555]">

Perbandingan Hotel

</h2>




<div className="mt-8 space-y-5">


{

comparison.map((item,index)=>(


<div

key={index}

className="
flex
justify-between
items-center
bg-[#F8FAFC]
p-5
rounded-2xl
"

>


<div>

<h3 className="font-bold">

{item.name}

</h3>


<p>

{item.total} Review

</p>

</div>




<div className="text-3xl font-black text-[#4874AD]">

⭐ {item.avg}

</div>



</div>


))


}


</div>



</div>







</div>


</section>


);


}


export default HotelInsight;