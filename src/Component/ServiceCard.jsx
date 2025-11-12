import React from 'react'

 const ServiceCard = () => {
  return (
    <div><section class="py-20 bg-linear-to-b from-white to-blue-50">
        <div class="w-[1000px] mx-auto px-6">
            <h2 class="text-4xl font-extrabold text-center text-gray-800 mb-4 tracking-tight">Our Services Keep You Smiling</h2>
            <p class="text-gray-600 text-center mb-12 w-[700px] mx-auto">
                Discover professional dental services crafted to enhance your smile’s health and beauty.
            </p>
             <div class="flex gap-6">
                <div class="w-[333px] bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-t-4 border-indigo-600">
                    <div class="text-blue-500 text-5xl mb-4">
                        <i class="fas fa-ambulance transition-transform duration-300 group-hover:scale-110"></i>
                    </div>
                     <h3 class="text-2xl font-semibold text-gray-800 mb-2">Emergency Cases</h3>
                    <p class="text-gray-600 mb-4">Swift, compassionate care for dental emergencies.</p>
                    <p class="font-bold text-indigo-600">+ (123) 456 7890</p>
                </div>
                 <div class="w-[333px] bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-t-4 border-indigo-600">
                    <div class="text-blue-400 text-5xl mb-4">
                        <i class="fas fa-clock transition-transform duration-300 group-hover:scale-110"></i>
                    </div>
                    <h3 class="text-2xl font-semibold text-gray-800 mb-2">Opening Hours</h3>
                    <ul class="text-gray-600 space-y-2">
                        <li>Mon - Fri: 8:00 - 19:00</li>
                        <li>Saturday: 10:00 - 17:00</li>
                        <li>Sunday: 10:00 - 16:00</li>
                </ul>
                </div>
                <div class="w-[333px] bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-t-4 border-indigo-600">
                    <div class="text-blue-300 text-5xl mb-4">
                        <i class="fas fa-calendar-check transition-transform duration-300 group-hover:scale-110"></i>
                    </div>
                    <h3 class="text-2xl font-semibold text-gray-800 mb-4">Book Appointment</h3>
                    <form class="space-y-3">
                        <select class="w-full p-2 rounded-lg border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition">
                            <option value="">Select Department</option>
                            <option value="general">General Dentistry</option>
                            <option value="orthodontics">Orthodontics</option>
                            <option value="implants">Dental Implants</option>
                        </select>
                        <input type="text" placeholder="Your Name" class="w-full p-2 rounded-lg border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"></input>
                        <input type="email" placeholder="Email" class="w-full p-2 rounded-lg border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"></input>
                        <input type="tel" placeholder="Phone" class="w-full p-2 rounded-lg border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"></input>
                        <div class="flex gap-2">
                            <input type="date" class="w-[162px] p-2 rounded-lg border border-gray-300 bg-gray-50"></input>
                            <input type="time" class="w-[162px] p-2 rounded-lg border border-gray-300 bg-gray-50"></input>
                        </div>
                        <button type="submit" class="w-full bg-linear-to-r from-indigo-600 to-blue-600 text-white p-2 rounded-lg hover:from-indigo-700 hover:to-blue-700 transition-all duration-300">
                            Book Now
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section></div>
  )
}


export default ServiceCard;