import React from "react";

export default function StartupWebsite() {
  return (
    <div className="font-sans text-gray-900 bg-white">
      {/* Navbar */}
      <header className="flex justify-between items-center p-4 shadow-md">
        <h1 className="text-xl font-bold">MyStartup</h1>
        <nav className="space-x-4">
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-center py-16 bg-gray-100">
        <h2 className="text-3xl font-bold mb-4">₹999 me apka Business Online</h2>
        <p className="mb-2">Website + WhatsApp Order System</p>
        <p className="mb-6 text-sm">No monthly fees | One-time payment | Full support</p>
        <a href="https://wa.me/919000000000?text=Hi%20I%20want%20a%20website" target="_blank">
          <button className="bg-green-500 text-white px-6 py-2 rounded-xl">Chat on WhatsApp</button>
        </a>
      </section>

      {/* Services */}
      <section id="services" className="p-8 bg-white">
        <h3 className="text-2xl font-semibold mb-6 text-center">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-4 shadow rounded-xl">
            <h4 className="font-bold">Website Setup</h4>
            <p>Simple website for your shop in 24 hours.</p>
          </div>
          <div className="p-4 shadow rounded-xl">
            <h4 className="font-bold">WhatsApp Orders</h4>
            <p>Customers order directly on WhatsApp.</p>
          </div>
          <div className="p-4 shadow rounded-xl">
            <h4 className="font-bold">Google Listing</h4>
            <p>Your shop visible on Google Maps.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="p-8 bg-gray-100">
        <h3 className="text-2xl font-semibold mb-6 text-center">Pricing</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-xl text-center">
            <h4 className="font-bold">Basic</h4>
            <p className="text-xl my-2">₹999</p>
            <p>1 Page Website + WhatsApp</p>
          </div>
          <div className="p-6 border rounded-xl text-center">
            <h4 className="font-bold">Standard</h4>
            <p className="text-xl my-2">₹2999</p>
            <p>5 Page Website + Google Setup</p>
          </div>
          <div className="p-6 border rounded-xl text-center">
            <h4 className="font-bold">Premium</h4>
            <p className="text-xl my-2">₹5999</p>
            <p>Full Business Online Setup</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="p-8 text-center bg-white">
        <h3 className="text-2xl font-semibold mb-4">Contact Us</h3>
        <p>Call/WhatsApp: +91 90000 00000</p>
        <p>Email: support@mystartup.in</p>
        <p className="mt-4">UPI Accepted (PhonePe / Google Pay / Paytm)</p>
      </section>

      {/* Floating WhatsApp Button */}
      <a href="https://wa.me/919000000000?text=Hi%20I%20want%20a%20website" target="_blank">
        <button className="fixed bottom-5 right-5 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg">
          WhatsApp
        </button>
      </a>

      {/* Footer */}
      <footer className="text-center p-4 bg-black text-white">
        <p>© 2026 MyStartup. All rights reserved.</p>
      </footer>
    </div>
  );
}
