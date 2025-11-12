import React from 'react'

 const TestimonialCard = () => {
  return (
    <div>
        <section class="py-20 bg-gray-100">
        <div class="w-[1000px] mx-auto px-6">
            <h2 class="text-4xl font-extrabold text-center text-gray-800 mb-4 tracking-tight">What Our Patients Say</h2>
            <p class="text-gray-600 text-center mb-12 w-[700px] mx-auto">
                A small river named Duden flows by their place, offering a serene dental experience.
            </p>
            <div class="flex gap-6">
                <div class="w-[333px] bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-indigo-600">
                    <p class="text-gray-600 mb-4">"The best dental experience! The staff is friendly and the environment is so calming."</p>
                    <p class="font-semibold text-gray-800">John Doe</p>
                </div>
                <div class="w-[333px] bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-indigo-600">
                    <p class="text-gray-600 mb-4">"I was nervous, but the team made me feel so comfortable. Highly recommend!"</p>
                    <p class="font-semibold text-gray-800">Jane Smith</p>
                </div>
                <div class="w-[333px] bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-indigo-600">
                    <p class="text-gray-600 mb-4">"Professional and efficient. My teeth have never looked better!"</p>
                    <p class="font-semibold text-gray-800">Emily Johnson</p>
                </div>
            </div>
        </div>
    </section>
    </div>
  );
}

export default TestimonialCard;
