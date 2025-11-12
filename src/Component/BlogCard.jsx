import React from 'react'

const BlogCard = () => {
  return (
    <div>
         <section class="py-20 bg-white">
        <div class="w-[1000px] mx-auto px-6">
            <h2 class="text-4xl font-extrabold text-center text-gray-800 mb-4 tracking-tight">Latest Blog Posts</h2>
            <p class="text-gray-600 text-center mb-12 w-[700px] mx-auto">
                Stay updated with our latest dental care tips and news.
            </p>
            <div class="flex gap-6">
                <div class="w-[333px] bg-gray-50 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <img src="src/assets/Images/blog1.jpg" alt="Blog 1" class="w-full h-48 object-cover rounded-lg mb-4"/>
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Top 5 Tips for a Brighter Smile</h3>
                    <p class="text-gray-600 mb-4">Learn how to maintain a healthy and bright smile with these simple tips.</p>
                    <a href="#" class="text-indigo-600 hover:text-indigo-800 transition-all duration-300">Read More</a>
                </div>
                <div class="w-[333px] bg-gray-50 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <img src="src/assets/Images/blog2 - Copy - Copy.jpg" alt="Blog 2" class="w-full h-48 object-cover rounded-lg mb-4"/>
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Benefits of Regular Checkups</h3>
                    <p class="text-gray-600 mb-4">Discover why regular dentist visits are crucial for oral health.</p>
                    <a href="#" class="text-indigo-600 hover:text-indigo-800 transition-all duration-300">Read More</a>
                </div>
                <div class="w-[333px] bg-gray-50 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <img src="src/assets/Images/blog3 - Copy.jpg" alt="Blog 3" class="w-full h-48 object-cover rounded-lg mb-4"/>
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Understanding Dental Implants</h3>
                    <p class="text-gray-600 mb-4">Everything you need to know about dental implants.</p>
                    <a href="#" class="text-indigo-600 hover:text-indigo-800 transition-all duration-300">Read More</a>
                </div>
            </div> 
        </div>
    </section>
    </div>
  );
}


export default BlogCard;