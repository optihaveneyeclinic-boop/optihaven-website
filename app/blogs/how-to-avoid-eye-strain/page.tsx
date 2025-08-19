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
            <span className="text-gray-900">How to Avoid Eye Strain from Mobile and Laptops</span>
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
                Digital Eye Health
              </span>
              <span className="text-sm text-gray-500">5 min read</span>
            </div>

            <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              How to Avoid Eye Strain from Mobile and Laptops
            </h1>

            <div className="flex items-center space-x-6 text-sm text-gray-600 mb-8">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Dr. Kanchan Lokhande</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>January 15, 2024</span>
              </div>
            </div>
          </div>

          <div className="relative mb-12">
            <Image
              src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750789660/modern-technology-job-people-concept-portrait-tired-young-female-employee-with-hair-bun-taking-off-eyeglasses-massaging-her-nose-bridge-feeling-stressed-because-lot-work_bakfuk.jpg"
              alt="Digital Eye Strain Prevention"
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
              In today's digital world, our eyes are constantly glued to screens — from mobiles to laptops — whether
              it's for work, study, or entertainment. However, prolonged screen time can lead to Digital Eye Strain
              (DES), also known as Computer Vision Syndrome. At OptiHaven Eye Clinic, we care about your eye health and
              are here to guide you on how to protect your vision in the digital age.
            </p>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6">What is Digital Eye Strain?</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Digital Eye Strain refers to a group of eye and vision-related problems resulting from prolonged use of
              digital devices. Common symptoms include:
            </p>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>Tired or dry eyes</li>
              <li>Blurred vision</li>
              <li>Headaches</li>
              <li>Neck and shoulder pain</li>
              <li>Difficulty focusing</li>
            </ul>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6">
              Tips to Avoid Eye Strain from Screens:
            </h2>

            <h3 className="font-playfair text-xl font-semibold text-gray-900 mt-8 mb-4">1. Follow the 20-20-20 Rule</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Every 20 minutes, look at something 20 feet away for at least 20 seconds. This simple rule helps relax the
              focusing muscles in your eyes.
            </p>

            <h3 className="font-playfair text-xl font-semibold text-gray-900 mt-8 mb-4">2. Blink More Often</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              When we focus on screens, we tend to blink less, leading to dry eyes. Make a conscious effort to blink
              more frequently to keep your eyes moist.
            </p>

            <h3 className="font-playfair text-xl font-semibold text-gray-900 mt-8 mb-4">
              3. Adjust Screen Brightness & Contrast
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Your screen should be as bright as your surrounding workspace. Adjust contrast for comfortable viewing and
              reduce strain on your eyes.
            </p>

            <h3 className="font-playfair text-xl font-semibold text-gray-900 mt-8 mb-4">
              4. Maintain Proper Screen Distance
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Keep your screen 20-26 inches away from your eyes, with the top of the screen at or below eye level.
            </p>

            <h3 className="font-playfair text-xl font-semibold text-gray-900 mt-8 mb-4">5. Use Blue Light Filters</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Consider using blue light filtering glasses or enabling blue light filters on your devices, especially
              during evening hours.
            </p>

            <h3 className="font-playfair text-xl font-semibold text-gray-900 mt-8 mb-4">6. Control Glare</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Position your screen to avoid glare from windows or lights. Use an anti-glare screen protector if
              necessary.
            </p>

            <h3 className="font-playfair text-xl font-semibold text-gray-900 mt-8 mb-4">
              7. Get Regular Eye Check-ups
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Regular comprehensive eye exams can detect vision problems that may contribute to digital eye strain.
            </p>

            <div className="bg-soft-green/20 rounded-lg p-6 my-8">
              <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-4">
                Special Tip for Students & Professionals:
              </h3>
              <p className="text-gray-700 leading-relaxed">
                If you spend more than 2 hours a day on screens, take scheduled breaks and use lubricating eye drops if
                needed.
              </p>
            </div>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6">
              When to Visit an Eye Specialist:
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              If you notice persistent headaches, eye pain, or blurry vision, consult your doctor immediately. Don't
              ignore these warning signs.
            </p>

            <div className="bg-gray-50 rounded-lg p-8 my-12 text-center">
              <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">
                Your Eyes Deserve Rest and Care
              </h3>
              <div className="space-y-2 text-gray-700">
                <p>
                  <strong>OptiHaven Eye Clinic & Optics</strong>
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
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Experiencing Digital Eye Strain?</h3>
            <p className="text-gray-600 mb-6">
              Schedule a consultation with our eye care experts at OptiHaven Eye Clinic for personalized advice and
              treatment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Book Consultation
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
