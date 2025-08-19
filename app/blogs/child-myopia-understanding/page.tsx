import Link from "next/link"
import Image from "next/image"
import { Calendar, User, ArrowLeft, Facebook, Twitter, Linkedin, Instagram, AlertTriangle, Heart } from "lucide-react"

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
            <span className="text-gray-900">Understanding Your Child's Myopia</span>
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
                Pediatric Eye Care
              </span>
              <span className="text-sm text-gray-500">8 min read</span>
            </div>

            <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Understanding Your Child's Myopia
            </h1>

            <div className="flex items-center space-x-6 text-sm text-gray-600 mb-8">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Dr. Kanchan Lokhande</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>January 1, 2024</span>
              </div>
            </div>
          </div>

          <div className="relative mb-12">
            <Image
              src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750790338/side-view-patients-ophthalmologist-s-office_1_hfa7ak.jpg"
              alt="Understanding Child Myopia"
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
            <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-6">
              Understanding Your Child's Myopia: A Growing Concern for Parents
            </h2>

            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Myopia (nearsightedness) is increasing rapidly among children. Early detection is essential to protect
              their vision long-term. At OptiHaven Eye Clinic, we specialize in pediatric eye care and help parents
              manage myopia with expert support.
            </p>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6 flex items-center">
              <span className="text-2xl mr-3"></span>
              What is Myopia?
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              Myopia is a refractive error where near vision is clear, but distant vision is blurry. It happens when the
              eyeball is too long or the cornea is too curved, causing light to focus in front of the retina instead of
              directly on it.
            </p>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6 flex items-center">
              <span className="text-2xl mr-3"></span>
              Why Is Myopia Increasing in Children?
            </h2>
            <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-700">
              <li>More screen time and digital device usage</li>
              <li>Less outdoor activity and natural light exposure</li>
              <li>Genetic predisposition</li>
              <li>Increased close-up tasks (reading, studying)</li>
              <li>Environmental factors and lifestyle changes</li>
            </ul>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6 flex items-center">
              <span className="text-2xl mr-3"></span>
              Signs of Myopia in Kids
            </h2>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8">
              <h3 className="font-playfair text-lg font-semibold text-yellow-800 mb-4">Watch for these signs:</h3>
              <ul className="list-disc pl-6 space-y-2 text-yellow-700">
                <li>Squinting at distant objects</li>
                <li>Sitting close to TV or computer screen</li>
                <li>Frequent headaches or eye strain</li>
                <li>Rubbing eyes frequently</li>
                <li>Holding books very close to face</li>
                <li>Trouble seeing the board at school</li>
                <li>Complaints of blurry vision</li>
              </ul>
            </div>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6 flex items-center">
              <span className="text-2xl mr-3"></span>
              Why Early Detection Matters
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              If untreated, myopia can worsen rapidly during childhood and lead to serious complications later in life,
              including:
            </p>

            <div className="bg-red-50 border-l-4 border-red-400 p-6 mb-8">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-playfair text-lg font-semibold text-red-800 mb-3">Potential Complications:</h3>
                  <ul className="list-disc pl-6 space-y-2 text-red-700">
                    <li>Retinal detachment</li>
                    <li>Glaucoma</li>
                    <li>Early cataracts</li>
                    <li>Myopic macular degeneration</li>
                  </ul>
                </div>
              </div>
            </div>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6 flex items-center">
              <span className="text-2xl mr-3"></span>
              Myopia Management at OptiHaven
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="font-playfair text-lg font-semibold text-blue-800 mb-4">Treatment Options:</h3>
                <ul className="list-disc pl-6 space-y-2 text-blue-700">
                  <li>Comprehensive pediatric eye exams</li>
                  <li>Corrective glasses and contact lenses</li>
                  <li>Myopia control lenses (DIMS, peripheral defocus)</li>
                  <li>Low-dose atropine drops</li>
                  <li>Lifestyle coaching and guidance</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="font-playfair text-lg font-semibold text-green-800 mb-4">Our Approach:</h3>
                <ul className="list-disc pl-6 space-y-2 text-green-700">
                  <li>Child-friendly examination environment</li>
                  <li>Advanced diagnostic equipment</li>
                  <li>Personalized treatment plans</li>
                  <li>Regular monitoring and follow-up</li>
                  <li>Parent education and support</li>
                </ul>
              </div>
            </div>

            <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-12 mb-6 flex items-center">
              <span className="text-2xl mr-3"></span>
              Lifestyle Tips for Parents
            </h2>
            <div className="bg-soft-green/20 rounded-lg p-6 mb-8">
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <Heart className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    <strong>Encourage outdoor play:</strong> Aim for 2+ hours of outdoor activity daily
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <Heart className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    <strong>Limit screen time:</strong> Follow age-appropriate guidelines for digital device use
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <Heart className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    <strong>Ensure good lighting:</strong> Provide adequate lighting while reading or studying
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <Heart className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    <strong>Follow the 20-20-20 rule:</strong> Every 20 minutes, look at something 20 feet away for 20
                    seconds
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <Heart className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    <strong>Schedule yearly eye exams:</strong> Regular check-ups are crucial for early detection
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-8 my-12 text-center">
              <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                <span className="text-2xl mr-3"></span>
                Schedule Your Child's Eye Exam
              </h3>
              <div className="space-y-2 text-gray-700">
                <p>
                  <strong> OptiHaven Eye Clinic & Optics</strong>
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
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">
              Concerned About Your Child's Vision?
            </h3>
            <p className="text-gray-600 mb-6">
              Schedule a comprehensive pediatric eye examination at OptiHaven Eye Clinic. Early detection and treatment
              can help protect your child's vision for life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Book Pediatric Eye Exam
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
