import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";



export default function Gallery() {


const [selected,setSelected] = useState<string | null>(null);



const images = [


{
title:"Garbage Collection Truck in Kenya",
image:"/garbage-collectors-with-truck-free-photo.jpg"
},


{
title:"Waste Collection Team Nairobi",
image:"/workers-Garbage-Collection-Company-in-Nairobi-768x576.jpg"
},


{
title:"Waste Dumping Site",
image:"/dumping.jpg"
},


{
title:"Recycling Process",
image:"/Recycling.jpg"
},


{
title:"Professional Cleaning Services",
image:"/cleaning.jpg"
},


{
title:"Clean Environment Project",
image:"/environment.jpg"
}



];



return (

<div className="min-h-screen bg-gray-100">


<Header />



{/* HERO */}

<section

className="
h-[55vh]
bg-cover
bg-center
flex
items-center
"

style={{

backgroundImage:
`url(${images[0].image})`

}}

>


<div className="
w-full
h-full
bg-black/60
flex
items-center
">


<div className="
max-w-7xl
mx-auto
px-6
text-white
">


<h1 className="
text-5xl
md:text-6xl
font-extrabold
">

Our Gallery

</h1>


<p className="
mt-4
text-lg
">

Leinad Enterprises waste collection and environmental projects.

</p>


</div>


</div>


</section>





{/* GALLERY */}


<section className="
max-w-7xl
mx-auto
px-6
py-16
">


<h2 className="
text-4xl
font-bold
text-center
text-green-800
mb-10
">

Leinad In Action

</h2>




<div className="
grid
md:grid-cols-3
gap-7
">


{

images.map((item,index)=>(


<div

key={index}

onClick={()=>setSelected(item.image)}

className="
bg-white
rounded-2xl
overflow-hidden
shadow-lg
cursor-pointer
group
"


>


<img

src={item.image}

alt={item.title}

className="
w-full
h-80
object-cover
group-hover:scale-110
transition
duration-500
"

/>


<div className="
p-4
font-bold
text-green-800
">

{item.title}

</div>


</div>


))


}


</div>


</section>





{/* POPUP */}


{

selected && (

<div

className="
fixed
inset-0
bg-black/80
flex
items-center
justify-center
z-50
p-5
"

onClick={()=>setSelected(null)}

>


<img

src={selected}

className="
max-w-5xl
w-full
rounded-xl
"

/>


</div>

)


}




<section className="
max-w-7xl
mx-auto
px-6
pb-16
">


<div className="
bg-green-900
text-white
rounded-3xl
p-10
text-center
">


<h2 className="
text-4xl
font-bold
">

Want To Work With Us?

</h2>


<p className="mt-4">

Contact Leinad Enterprises for reliable waste management.

</p>


<Link to="/contact">


<button className="
mt-6
bg-white
text-green-900
px-8
py-3
rounded-full
font-bold
">

CONTACT US

</button>


</Link>


</div>


</section>




<Footer />


</div>


);


}