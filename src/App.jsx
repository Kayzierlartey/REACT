import React from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-200 py-10">
      
      {/* Title */}
      <h1 className="text-center text-xl font-semibold mb-8">
        Contact App
      </h1>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Contact Form */}
        <div className="bg-white border rounded-md shadow-sm p-6">
          <h2 className="text-center font-semibold underline mb-4">
            Contact Form
          </h2>
          <ContactForm />
        </div>

        {/* Contact List */}
        <div className="bg-white border rounded-md shadow-sm p-6">
          <h2 className="text-center font-semibold underline mb-4">
            Contact List
          </h2>
          <ContactList />
        </div>

      </div>
    </div>
  );
};

export default App;

