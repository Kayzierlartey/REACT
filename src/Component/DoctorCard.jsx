import React from 'react'

 const DoctorCard = () => {
  return (
    <div>
       <section class="py-20 bg-linear-to-b from-gray-50 to-white">
        <div class="w-[1000px] mx-auto px-6">
            <h2 class="text-4xl font-extrabold text-center text-gray-800 mb-12 tracking-tight">Meet Our Expert Team</h2>
            <div class="flex gap-6">
                <div class="w-[250px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
                    <img src="src/assets/Images/image1 - Copy.jpg" alt="Doctor 1" class="w-full h-48 object-cover"/>
                    <div class="p-4">
                        <h3 class="text-xl font-bold text-gray-800 mb-2">Patrick Jacobson</h3>
                        <p class="text-gray-600">Dentist</p>
                    </div>
                </div>
                <div class="w-[250px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
                    <img src="src/assets/Images/image2 - Copy - Copy.jpg" alt="Doctor 2" class="w-full h-48 object-cover"/>
                    <div class="p-4">
                        <h3 class="text-xl font-bold text-gray-800 mb-2">Cyril Javari</h3>
                        <p class="text-gray-600">Dentist</p>
                    </div>
                </div>
                 <div class="w-[250px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
                    <img src="src/assets/Images/image3.jpg" alt="Doctor 3" class="w-full h-48 object-cover"/>
                    <div class="p-4">
                        <h3 class="text-xl font-bold text-gray-800 mb-2">Joseph John</h3>
                        <p class="text-gray-600">Dentist</p>
                    </div>
                </div>
                <div class="w-[250px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
                    <img src="src/assets/Images/image4.jpg" alt="Doctor 4" class="w-full h-48 object-cover"/>
                    <div class="p-4">
                        <h3 class="text-xl font-bold text-gray-800 mb-2">Joshua</h3>
                        <p class="text-gray-600">Dentist</p>
                    </div>
                </div>
            </div> 
        </div>
    </section>
    </div>
  )
}

export default DoctorCard;
