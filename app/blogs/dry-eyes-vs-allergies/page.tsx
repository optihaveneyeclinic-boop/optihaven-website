import Link from "next/link"
import Image from "next/image"
import { Calendar, User, ArrowLeft, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

export default function BlogPost() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Breadcrumb */}
      <section className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-green-700 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blogs" className="hover:text-green-700 transition-colors">
              Blogs
            </Link>
            <span>/</span>
            <span className="text-gray-900">Dry Eyes vs Eye Allergies: What's the Difference?</span>
          </nav>
        </div>
      </section>

      {/* Article Header */}
      <section className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/blogs" className="inline-flex items-center space-x-2 text-green-700 hover:text-green-800 mb-8">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blogs</span>
          </Link>

          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <span className="bg-soft-green text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                Eye Conditions
              </span>
              <span className="text-sm text-gray-500">7 min read</span>
            </div>

            <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Dry Eyes vs Eye Allergies: What's the Difference?
            </h1>

            <div className="flex items-center space-x-6 text-sm text-gray-600 mb-8">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Dr. Kanchan Lokhande</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>January 10, 2024</span>
              </div>
            </div>
          </div>

          <div className="relative mb-12">
            <Image
              src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750790121/shutterstock_2224928481_bidu0p.jpg"
              alt="Dry Eyes vs Eye Allergies"
              width={800}
              height={400}
              className="rounded-xl shadow-lg w-full h-64 sm:h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Many people experience red, itchy, or watery eyes, and often assume it's just an allergy or dryness. But
              dry eye syndrome and eye allergies are different conditions that require different treatments.
              Understanding the difference is crucial for getting the right diagnosis and effective treatment.
            </p>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6">What Are Dry Eyes?</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Dry Eye Syndrome occurs when your eyes don't produce enough tears or when the tears evaporate too quickly.
              This can happen due to various factors including age, medications, environmental conditions, or underlying
              health issues.
            </p>

            <h3 className="font-playfair text-xl font-semibold text-gray-900 mt-8 mb-4">Dry Eye Symptoms:</h3>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Burning or stinging sensation</li>
              <li>Gritty feeling in the eyes</li>
              <li>Redness and irritation</li>
              <li>Blurred vision</li>
              <li>Sensitivity to light</li>
              <li>Paradoxically, watery eyes (as a reflex response)</li>
            </ul>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6">What Are Eye Allergies?</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Eye allergies (allergic conjunctivitis) happen when your eyes react to allergens like pollen, dust mites,
              pet dander, or other environmental triggers. Your immune system overreacts to these substances, causing
              inflammation.
            </p>

            <h3 className="font-playfair text-xl font-semibold text-gray-900 mt-8 mb-4">Eye Allergy Symptoms:</h3>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Intense itchy eyes</li>
              <li>Redness and swelling</li>
              <li>Swelling of eyelids</li>
              <li>Clear, watery discharge</li>
              <li>Sneezing or nasal congestion (often accompanying)</li>
              <li>Seasonal patterns (worse during allergy seasons)</li>
            </ul>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6">
              Dry Eyes vs Eye Allergies: Key Differences
            </h2>

            <div className="overflow-x-auto mb-8">
              <table className="w-full border-collapse border border-gray-300 bg-white rounded-lg">
                <thead>
                  <tr className="bg-soft-green/20">
                    <th className="border border-gray-300 px-4 py-3 text-left font-playfair font-semibold">Feature</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-playfair font-semibold">Dry Eyes</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-playfair font-semibold">
                      Eye Allergies
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-3 font-medium">Primary Cause</td>
                    <td className="border border-gray-300 px-4 py-3">Tear production issue</td>
                    <td className="border border-gray-300 px-4 py-3">Allergens (pollen, dust, etc.)</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 font-medium">Itching</td>
                    <td className="border border-gray-300 px-4 py-3">Mild or rare</td>
                    <td className="border border-gray-300 px-4 py-3">Very common and intense</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-3 font-medium">Discharge</td>
                    <td className="border border-gray-300 px-4 py-3">Minimal</td>
                    <td className="border border-gray-300 px-4 py-3">Clear and watery</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 font-medium">Timing</td>
                    <td className="border border-gray-300 px-4 py-3">Worse with screen use</td>
                    <td className="border border-gray-300 px-4 py-3">Worse during allergy season</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-3 font-medium">Associated Symptoms</td>
                    <td className="border border-gray-300 px-4 py-3">Burning, gritty feeling</td>
                    <td className="border border-gray-300 px-4 py-3">Sneezing, runny nose</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6">
              Treatment at OptiHaven Eye Clinic
            </h2>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-4">For Dry Eyes:</h3>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Artificial tears and lubricating drops</li>
                  <li>Lifestyle changes (humidity, screen breaks)</li>
                  <li>Prescription eye drops</li>
                  <li>Punctal plugs (in severe cases)</li>
                  <li>Omega-3 supplements</li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-4">For Eye Allergies:</h3>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Antihistamine eye drops</li>
                  <li>Cold compress for relief</li>
                  <li>Avoiding known allergens</li>
                  <li>Oral antihistamines</li>
                  <li>Mast cell stabilizers</li>
                </ul>
              </div>
            </div>

            <div className="bg-red-50 border-l-4 border-red-400 p-6 mb-8">
              <h3 className="font-playfair text-lg font-semibold text-red-800 mb-2">Important Warning:</h3>
              <p className="text-red-700">
                Don't use allergy drops for dry eyes and vice versa. Using the wrong treatment can worsen your
                condition. Always get an accurate diagnosis from an eye care professional.
              </p>
            </div>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6">When to See an Eye Doctor</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              If you're experiencing persistent eye discomfort, it's important to get a proper diagnosis. At OptiHaven
              Eye Clinic, our experienced doctors can determine whether you have dry eyes, allergies, or another
              condition, and provide the most effective treatment plan.
            </p>

            <div className="bg-gray-50 rounded-lg p-8 my-12 text-center">
              <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Book Your Consultation</h3>
              <div className="space-y-2 text-gray-700">
                <p>
                  <strong> OptiHaven Eye Clinic & Optics</strong>
                </p>
                <p>A-103, Adiamville Society, Gaikwad Nagar, Punawale, 411033</p>
                <p>
                  <strong></strong>{" "}
                  <a href="tel:+917559455546" className="text-green-700 hover:underline">
                    +91 7559455546
                  </a>
                </p>
                <p>
                  <strong></strong>{" "}
                  <a href="mailto:drkanchan@optihaven.in" className="text-green-700 hover:underline">
                    drkanchan@optihaven.in
                  </a>
                </p>
                <p>
                  <strong> Instagram:</strong>{" "}
                  <a href="https://instagram.com/optihaven_eye_clinic" className="text-green-700 hover:underline">
                    @optihaven_eye_clinic
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Social Sharing */}
          <div className="border-t pt-8 mt-12">
            <div className="flex items-center justify-between">
              <h4 className="font-playfair text-lg font-semibold text-gray-900">Share this article:</h4>
              <div className="flex items-center space-x-4">
                <button className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <Facebook className="w-5 h-5" />
                </button>
                <button className="w-10 h-10 bg-blue-400 text-white rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                  <Twitter className="w-5 h-5" />
                </button>
                <button className="w-10 h-10 bg-blue-700 text-white rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </button>
                <button className="w-10 h-10 bg-pink-600 text-white rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors">
                  <Instagram className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-soft-green/20 rounded-2xl p-8 mt-12 text-center">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Unsure About Your Eye Symptoms?</h3>
            <p className="text-gray-600 mb-6">
              Get a professional diagnosis and personalized treatment plan from our expert eye care team at OptiHaven
              Eye Clinic.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Schedule Appointment
              </Link>
              <a href="tel:+917559455546" className="btn-secondary">
                Call Now: +91 7559455546
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
