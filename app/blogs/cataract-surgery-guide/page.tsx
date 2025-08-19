import Link from "next/link"
import Image from "next/image"
import { Calendar, User, ArrowLeft, Facebook, Twitter, Linkedin, Instagram, CheckCircle } from "lucide-react"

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
            <span className="text-gray-900">When Should You Get Cataract Surgery?</span>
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
                Cataract Care
              </span>
              <span className="text-sm text-gray-500">6 min read</span>
            </div>

            <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              When Should You Get Cataract Surgery? — A Guide by OptiHaven Eye Clinic
            </h1>

            <div className="flex items-center space-x-6 text-sm text-gray-600 mb-8">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Dr. Kanchan Lokhande</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>January 5, 2024</span>
              </div>
            </div>
          </div>

          <div className="relative mb-12">
            <Image
              src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750790607/Picture1-min_q02bnv.jpg"
              alt="Cataract Surgery Guide"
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
              Cataracts are one of the most common eye conditions affecting people over the age of 50. They cause cloudy
              vision, glare, and can interfere with daily activities like reading and driving. If you're wondering when
              it's the right time to get cataract surgery, this guide will help you understand the symptoms, timing, and
              treatment options.
            </p>

            <p className="text-gray-700 leading-relaxed mb-8">
              At OptiHaven Eye Clinic & Optics in Pune, we specialize in accurate cataract diagnosis and advanced
              surgical care with compassion.
            </p>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6 flex items-center">
              <span className="text-2xl mr-3"></span>
              What is a Cataract?
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              A cataract is the clouding of the natural lens inside your eye. As cataracts develop, they block light
              from reaching the retina, resulting in blurry or dim vision. Over time, this can lead to significant
              visual impairment if not treated.
            </p>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6 flex items-center">
              <span className="text-2xl mr-3"></span>
              Common Symptoms of Cataracts
            </h2>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Blurry or cloudy vision</li>
              <li>Difficulty seeing clearly at night</li>
              <li>Sensitivity to bright lights and glare</li>
              <li>Halos around lights</li>
              <li>Faded or yellowed colors</li>
              <li>Frequent changes in eyeglass prescription</li>
              <li>Double vision in one eye</li>
            </ul>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6 flex items-center">
              <span className="text-2xl mr-3">🕒</span>
              When Should You Get Cataract Surgery?
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">You should consider surgery if:</p>

            <div className="bg-soft-green/20 rounded-lg p-6 mb-8">
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Vision interferes with daily life (reading, driving, screens)</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Glasses no longer help</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">You experience glare, halos, or double vision</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Your doctor recommends it based on examination</span>
                </li>
              </ul>
            </div>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6 flex items-center">
              <span className="text-2xl mr-3"></span>
              How is Cataract Surgery Done?
            </h2>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Outpatient procedure</li>
              <li>Lens is replaced with a clear intraocular lens (IOL)</li>
              <li>Quick recovery (usually less than 20 minutes)</li>
              <li>We use advanced phacoemulsification with top-quality IOLs</li>
            </ul>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6 flex items-center">
              <span className="text-2xl mr-3"></span>
              Why Choose OptiHaven Eye Clinic?
            </h2>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Early cataract diagnosis</li>
              <li>Experienced ophthalmologists</li>
              <li>Latest technology for safe, bladeless surgery</li>
              <li>Personalized post-operative care</li>
            </ul>

            <div className="bg-gray-50 rounded-lg p-8 my-12 text-center">
              <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                <span className="text-2xl mr-3"></span>
                Book Your Eye Check-Up Today
              </h3>
              <div className="space-y-2 text-gray-700">
                <p>
                  <strong>OptiHaven Eye Clinic & Optics</strong>
                </p>
                <p>A-103, Adiamville Society, Gaikwad Nagar, Punawale, Mulshi, 411033</p>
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
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Concerned About Cataracts?</h3>
            <p className="text-gray-600 mb-6">
              Schedule a comprehensive eye examination with our cataract specialists at OptiHaven Eye Clinic for expert
              diagnosis and treatment planning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Book Eye Exam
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
