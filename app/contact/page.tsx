"use client"

import type React from "react"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    preferredTime: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()

  const { name, mobile, preferredTime, message } = formData
  const text = `Hello, I would like to book an appointment.%0A
Name: ${name}%0A
Mobile: ${mobile}%0A
Preferred Time: ${preferredTime || "Not specified"}%0A
Message: ${message || "N/A"}`

  const whatsappURL = `https://wa.me/917559455546?text=${text}`
  window.open(whatsappURL, "_blank")
}


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Contact OptiHaven</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Get in touch with us to schedule your appointment or learn more about our services. We're here to help you
              see better and live brighter.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-8">Get in Touch</h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-soft-green rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Clinic Address</h3>
                    <p className="text-gray-600 leading-relaxed">
                      OptiHaven Eye Clinic & Optics
                      <br />
                      1st Floor, Shop No A-103
                      <br />
                      Adiamville Society, Gaikwad Nagar
                      <br />
                      Punawale, Mulshi 411033
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-soft-green rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Phone & WhatsApp</h3>
                    <a href="tel:+917559455546" className="text-gray-600 hover:text-gray-900 block">
                      +91 7559455546
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-soft-green rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                    <a href="mailto:drkanchan@optihaven.in" className="text-gray-600 hover:text-gray-900">
                      drkanchan@optihaven.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-soft-green rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Clinic Hours</h3>
                    <div className="text-gray-600 space-y-1">
                      <p className="flex items-center">
                        <span className="mr-2"></span>
                        10:00 AM – 1:00 PM
                      </p>
                      <p className="flex items-center">
                        <span className="mr-2"></span>
                        6:00 PM – 9:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="mt-8 space-y-4">
                <a href="tel:+917559455546" className="btn-primary w-full flex items-center justify-center space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/917559455546"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href="https://maps.google.com/?q=1st+Floor,+Shop+No+A-103,+Adiamville+Society,+Gaikwad+Nagar,+Punawale,+Mulshi+411033"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full flex items-center justify-center space-x-2"
                >
                  <Navigation className="w-5 h-5" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Appointment Booking Form */}
            <div>
              <div className="card">
                <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-6">Book Appointment</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-soft-green focus:border-transparent transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-2">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      id="mobile"
                      name="mobile"
                      required
                      value={formData.mobile}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-soft-green focus:border-transparent transition-colors"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>

                  <div>
                    <label htmlFor="preferredTime" className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Time
                    </label>
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-soft-green focus:border-transparent transition-colors"
                    >
                      <option value="">Select preferred time</option>
                      <option value="morning">Morning (10:00 AM - 1:00 PM)</option>
                      <option value="evening">Evening (6:00 PM - 9:00 PM)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message (Optional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-soft-green focus:border-transparent transition-colors resize-none"
                      placeholder="Tell us about your concerns or questions..."
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Submit Appointment Request
                  </button>
                </form>

                <div className="mt-6 p-4 bg-soft-green/10 rounded-lg">
                  <p className="text-sm text-gray-600">
                    <strong>Note:</strong> This is an appointment request. We will contact you within 24 hours to
                    confirm your appointment time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">Find Us</h2>
            <p className="text-lg text-gray-600">Located in the heart of Punawale for easy access</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="aspect-w-16 aspect-h-9 h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.5!2d73.7!3d18.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDM2JzAwLjAiTiA3M8KwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="OptiHaven Eye Clinic Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
            <h3 className="font-playfair text-2xl font-bold text-red-800 mb-4">Emergency Eye Care</h3>
            <p className="text-red-700 mb-6">
              For urgent eye emergencies outside clinic hours, please contact us immediately or visit the nearest
              emergency room.
            </p>
            <a
              href="tel:+917559455546"
              className="inline-flex items-center space-x-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>Emergency Contact: +91 7559455546</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
