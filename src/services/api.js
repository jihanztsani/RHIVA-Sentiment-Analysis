const API_URL =
"http://127.0.0.1:5000";


export async function predictReview(text){


const response = await fetch(

`${API_URL}/predict`,

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

text:text

})

}

);



if(!response.ok){

throw new Error(
"Prediction gagal"
);

}



return await response.json();


}