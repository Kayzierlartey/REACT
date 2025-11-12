import React from 'react'
import Hero from './Component/Hero';
import Navbar from './Component/NavBar';
import ServiceCard from './Component/ServiceCard';
import ServicesSection from './Component/ServicesSection';
import DoctorCard from './Component/DoctorCard';
import TestimonialCard from './Component/TestimonialCard';
import BlogCard from './Component/BlogCard';
import FAQItem from './Component/FAQItem';
import ContactForm from './Component/ContactForm';
import Footer from './Component/Footer';
// import Navbar from './Component/Navbar';


const App = () => {
  return (
    <div>
     <Navbar />
     <Hero />
     <ServiceCard />
     <ServicesSection />
     <DoctorCard />
     <TestimonialCard />
     <BlogCard />
     <FAQItem />
     <ContactForm />
     <Footer />
    </div>
  )
}

export default App;