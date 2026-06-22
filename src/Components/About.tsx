import Header from "./Header";
import Footer from "./Footer";
import { Link } from "react-router-dom";


export default function About() {


return (

<div className="min-h-screen bg-gray-100">


<Header />



{/* HERO */}

<section

className="
h-[60vh]
bg-cover
bg-center
flex
items-center
"

style={{

backgroundImage:
"url('/dumping.jpg')"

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

About Leinad Enterprises

</h1>


<p className="
mt-4
text-lg
max-w-3xl
">

A professional waste management company providing
garbage collection, recycling and cleaning solutions
across Nairobi.

</p>


</div>


</div>


</section>








{/* WHO WE ARE */}


<section className="
max-w-7xl
mx-auto
px-6
py-16
grid
md:grid-cols-2
gap-10
items-center
">


<img

src="/cleaning.jpg"

alt="Cleaning services"

className="
rounded-3xl
shadow-xl
w-full
h-112.5
object-cover
"

/>



<div>


<h4 className="
text-green-700
font-bold
tracking-widest
uppercase
">

Who We Are

</h4>



<h2 className="
text-4xl
font-bold
mt-3
">

LEINAD ENTERPRISES LIMITED

</h2>



<p className="
mt-5
text-gray-600
leading-relaxed
">

We specialize in professional waste management
services including garbage collection, recycling,
cleaning and responsible waste disposal.

</p>



<p className="
mt-4
text-gray-600
leading-relaxed
">

Our mission is to create cleaner communities through
reliable waste solutions and environmentally friendly
practices.

</p>



<div className="
mt-6
bg-green-700
text-white
p-5
rounded-xl
font-bold
text-center
">

BIN IT, BAG IT & WE COLLECT IT !

</div>


</div>



</section>










{/* OPERATIONS IMAGES */}



<section className="
bg-white
py-16
">


<div className="
max-w-7xl
mx-auto
px-6
">


<h2 className="
text-4xl
font-bold
text-green-800
text-center
mb-10
">

Our Operations

</h2>



<div className="
grid
md:grid-cols-3
gap-8
">



<div className="
bg-gray-100
rounded-2xl
overflow-hidden
shadow-lg
">


<img

src="/workers-Garbage-Collection-Company-in-Nairobi-768x576.jpg"

alt="Garbage workers"

className="
w-full
h-72
object-cover
"

/>


<h3 className="
p-4
font-bold
text-center
text-green-800
">

Garbage Collection Team

</h3>


</div>







<div className="
bg-gray-100
rounded-2xl
overflow-hidden
shadow-lg
">


<img

src="/dumping.jpg"

alt="Dumping site"

className="
w-full
h-72
object-cover
"

/>


<h3 className="
p-4
font-bold
text-center
text-green-800
">

Waste Disposal Site

</h3>


</div>








<div className="
bg-gray-100
rounded-2xl
overflow-hidden
shadow-lg
">


<img

src="/environment.jpg"

alt="Environment"

className="
w-full
h-72
object-cover
"

/>


<h3 className="
p-4
font-bold
text-center
text-green-800
">

Environmental Conservation

</h3>


</div>



</div>


</div>


</section>









{/* MISSION VISION VALUES */}



<section className="
py-16
">


<div className="
max-w-7xl
mx-auto
px-6
grid
md:grid-cols-3
gap-6
">



<div className="
bg-white
p-8
rounded-2xl
shadow-md
border-t-4
border-green-700
">


<h3 className="
text-2xl
font-bold
text-green-800
">

Our Mission

</h3>


<p className="
mt-3
text-gray-600
">

To provide reliable and sustainable waste management
services that improve cleanliness.

</p>


</div>





<div className="
bg-white
p-8
rounded-2xl
shadow-md
border-t-4
border-green-700
">


<h3 className="
text-2xl
font-bold
text-green-800
">

Our Vision

</h3>


<p className="
mt-3
text-gray-600
">

To become a leading waste management company
through innovation and environmental care.

</p>


</div>






<div className="
bg-white
p-8
rounded-2xl
shadow-md
border-t-4
border-green-700
">


<h3 className="
text-2xl
font-bold
text-green-800
">

Our Values

</h3>


<p className="
mt-3
text-gray-600
">

Integrity, professionalism, reliability and commitment
to a cleaner environment.

</p>


</div>



</div>


</section>









{/* CTA */}


<section className="
max-w-7xl
mx-auto
px-6
py-16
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

Let's Keep Nairobi Clean Together

</h2>


<p className="
mt-4
">

Contact Leinad Enterprises today for professional waste solutions.

</p>



<Link to="/contact">


<button

className="
mt-6
bg-white
text-green-900
px-8
py-3
rounded-full
font-bold
"

>

CONTACT US

</button>


</Link>



</div>


</section>





<Footer />


</div>


)

}