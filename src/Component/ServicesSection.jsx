import React from 'react'

 const ServicesSection = () => {
  return (
    <div>
    <section class="py-16 bg-white">
        <div class="w-[1000px] mx-auto px-6">
            <div class="flex gap-6 text-center">
                <div class="w-[250px] bg-linear-to-b from-gray-50 to-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <i class="fas fa-tooth text-4xl text-indigo-600 mb-4"></i>
                    <h3 class="text-xl font-semibold text-gray-800">Teeth Whitening</h3>
                </div>
                 <div class="w-[250px] bg-linear-to-b from-gray-50 to-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <i class="fas fa-teeth-open text-4xl text-indigo-600 mb-4"></i>
                    <h3 class="text-xl font-semibold text-gray-800">Teeth Cleaning</h3>
                </div>
                <div class="w-[250px] bg-linear-to-b from-gray-50 to-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <i class="fas fa-ruler-combined text-4xl text-indigo-600 mb-4"></i>
                    <h3 class="text-xl font-semibold text-gray-800">Quality Brackets</h3>
                </div>
                <div class="w-[250px] bg-linear-to-b from-gray-50 to-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <i class="fas fa-tooth text-4xl text-indigo-600 mb-4"></i>
                    <h3 class="text-xl font-semibold text-gray-800">Dental Implants</h3>
                </div>
            </div>
        </div>
    </section>
    </div>
  );
}


export default ServicesSection;