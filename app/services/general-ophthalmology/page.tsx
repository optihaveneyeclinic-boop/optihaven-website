"use client"

import Link from "next/link"
import Image from "next/image"
import {
  ArrowLeft,
  Eye,
  Activity,
  Glasses,
  Droplets,
  Shield,
  Baby,
  Users,
  ChevronDown,
  Phone,
  Calendar,
} from "lucide-react"
import { useState } from "react"

// FAQ Component
function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: { question: string; answer: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4 overflow-hidden">
      <button
        className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 flex justify-between items-center transition-colors"
        onClick={onToggle}
      >
        <span className="font-semibold text-gray-900">{question}</span>
        <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <p className="text-gray-700 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  )
}

// FAQ Section Component
function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const faqs = [
    {
      question: "What is General Ophthalmology?",
      answer:
        "General Ophthalmology is comprehensive eye care that includes routine eye examinations, diagnosis and treatment of common eye conditions, vision correction, and preventive care for patients of all ages. It covers everything from basic vision testing to managing conditions like dry eyes, infections, and refractive errors.",
    },
    {
      question: "How often should I get my eyes checked?",
      answer:
        "For adults with no symptoms or risk factors, we recommend eye exams every 1-2 years. Children should have their first comprehensive eye exam by age 3, then before starting school and every 1-2 years thereafter. Adults over 60 or those with conditions like diabetes should have annual exams.",
    },
    {
      question: "Do you provide glasses or contact lens prescriptions?",
      answer:
        "Yes, we provide comprehensive vision testing and prescriptions for both glasses and contact lenses. Our clinic also has an optical shop where you can choose from a wide selection of frames and lenses to suit your style and budget.",
    },
    {
      question: "Can I bring my child for an eye check-up?",
      answer:
        "We specialize in pediatric eye care and create a comfortable, child-friendly environment. Early detection of vision problems is crucial for your child's development and academic success. We recommend the first eye exam by age 3.",
    },
    {
      question: "I have diabetes. Should I get a special eye exam?",
      answer:
        "Yes, diabetic patients need specialized diabetic retinopathy screening at least once a year. Diabetes can cause serious eye complications, and early detection is key to preventing vision loss. We offer comprehensive diabetic eye examinations with advanced imaging technology.",
    },
    {
      question: "What should I bring to my eye appointment?",
      answer:
        "Please bring your current glasses or contact lenses, a list of medications you're taking, your insurance information, and any previous eye exam records. If you have specific concerns or symptoms, make a note to discuss them with the doctor.",
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600">Common questions about general eye care</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openFAQ === index}
              onToggle={() => setOpenFAQ(openFAQ === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function GeneralOphthalmologyPage() {
  const services = [
    {
      icon: Eye,
      title: "Visual Check-Up",
      description: "Comprehensive vision testing and eye health evaluation using advanced diagnostic equipment.",
    },
    {
      icon: Activity,
      title: "Intraocular Pressure Measurement",
      description: "Precise measurement of eye pressure to screen for glaucoma and other eye conditions.",
    },
    {
      icon: Glasses,
      title: "Prescription for Glasses & Contact Lenses",
      description: "Accurate vision correction prescriptions with a wide selection of frames and lenses.",
    },
    {
      icon: Droplets,
      title: "Dry Eye Management",
      description:
        "Comprehensive treatment plans for dry eye syndrome including artificial tears and lifestyle modifications.",
    },
    {
      icon: Shield,
      title: "Conjunctivitis Care",
      description: "Diagnosis and treatment of pink eye and other inflammatory eye conditions.",
    },
    {
      icon: Baby,
      title: "Pediatric Eye Exams",
      description: "Specialized eye care for children with child-friendly examination techniques.",
    },
    {
      icon: Users,
      title: "Geriatric Eye Care",
      description: "Comprehensive eye care for seniors, including age-related condition management.",
    },
    {
      icon: Eye,
      title: "Refractive Error Correction",
      description: "Treatment for nearsightedness, farsightedness, astigmatism, and presbyopia.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-soft-green/10 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/services" className="text-gray-600 hover:text-gray-900 flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" />
              Services
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">General Ophthalmology</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-playfair text-4xl sm:text-5xl font-bold mb-6 text-green-600">
                General Ophthalmology
              </h1>
              <p className="text-xl text-gray-700 mb-6 font-light">Comprehensive Eye Care for All Ages</p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                At OptiHaven Eye Clinic & Optics, we provide complete general eye care services including routine
                check-ups, vision correction, and early detection of eye diseases for children, adults, and elderly
                patients. Our comprehensive approach ensures your vision health is maintained at every stage of life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary">
                  Book Appointment
                </Link>
                <a href="tel:+917559455546" className="btn-secondary">
                  Call Now
                </a>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750590398/doctor-pouring-some-eye-drops-patient_e92ci7.jpg"
                alt="General Ophthalmology - Comprehensive Eye Care"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
              {/* Floating decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-soft-green rounded-full opacity-80 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-dark-green rounded-full opacity-60 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-6">Complete Eye Care Solutions</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Our general ophthalmology services encompass a wide range of eye care needs, from routine vision screenings
            to complex diagnostic evaluations. We believe in preventive care and early intervention to maintain optimal
            eye health throughout your lifetime. Whether you're experiencing vision changes, eye discomfort, or simply
            need a routine check-up, our experienced team is here to provide personalized, compassionate care.
          </p>
        </div>
      </section>

      {/* Key Services */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our General Ophthalmology Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive eye care services tailored to meet your individual needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-soft-green rounded-full flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-gray-800" />
                  </div>
                  <h3 className="font-playfair text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two-Column Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-6">
                Expert Care by Dr. Kanchan Lokhande
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Dr. Kanchan Lokhande brings years of experience in general ophthalmology, combining traditional
                expertise with modern diagnostic technology. At OptiHaven Eye Clinic, we believe in building long-term
                relationships with our patients, understanding their unique vision needs, and providing personalized
                care that goes beyond just treating symptoms.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our approach focuses on preventive care, early detection, and patient education. We take the time to
                explain your condition, discuss treatment options, and ensure you feel comfortable and informed
                throughout your care journey.
              </p>
              <div className="bg-soft-green/20 rounded-xl p-6">
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Our Promise to You</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-soft-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Comprehensive and thorough examinations
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-soft-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Clear communication about your eye health
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-soft-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Personalized treatment plans
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-soft-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Comfortable and welcoming environment
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750590074/WhatsApp_Image_2025-06-22_at_4.22.18_PM_wrmsip.jpg"
                alt="Dr. Kanchan Lokhande - OptiHaven Eye Clinic"
                width={400}
                height={500}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-soft-green/30 rounded-full"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-cream rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Call-to-Action Section */}
      

      {/* Contact Information */}
      
    </div>
  )
}
