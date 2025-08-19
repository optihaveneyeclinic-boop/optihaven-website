import Link from "next/link"
import Image from "next/image"
import { Eye, Monitor, Zap, CheckCircle, ArrowLeft } from "lucide-react"

export default function ComputerizedVisionPage() {
  const services = [
    {
      title: "Computerized Vision Testing (Autorefractometry)",
      description:
        "Automated measurement of refractive errors using advanced digital technology for precise prescription determination.",
    },
    {
      title: "Corneal Curvature Assessment (Keratometry)",
      description:
        "Detailed analysis of corneal shape and curvature to detect astigmatism and other corneal irregularities.",
    },
    {
      title: "Digital Visual Acuity Testing (LED/LCD Charts)",
      description:
        "Modern digital charts providing accurate visual acuity measurements with enhanced precision and clarity.",
    },
    {
      title: "Slit Lamp Examination with Digital Optics",
      description:
        "Comprehensive examination of eye structures using advanced slit lamp technology with digital enhancement.",
    },
  ]

  const benefits = [
    "Higher accuracy than traditional methods",
    "Faster examination process",
    "Detailed digital documentation",
    "Early detection of eye conditions",
    "Comfortable patient experience",
    "Precise prescription measurements",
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
            <span className="text-gray-900">Computerized Vision Examination</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20 min-h-[600px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-playfair text-4xl sm:text-5xl font-bold mb-6 text-green-600">
                Computerized Vision Examination
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Experience the precision of modern eye care with our advanced computerized vision testing technology.
                Get accurate, comprehensive eye examinations that detect issues early and provide precise prescriptions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary">
                  Book Examination
                </Link>
                <a href="tel:+917559455546" className="btn-secondary">
                  Call for Info
                </a>
              </div>
            </div>
            <div className="relative-min-h-[400px]">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750590389/istockphoto-1189208254-612x612_lskjr9.jpg"
                alt="Side view of woman getting her eyes checked"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
              {/* Floating decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-soft-green rounded-full opacity-80 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-dark-green rounded-full opacity-60 animate-pulse delay-1000"></div>
              <div className="absolute top-1/2 -left-6 w-12 h-12 bg-soft-green/50 rounded-full opacity-70"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Details */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Computerized Vision Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Advanced digital technology for comprehensive and precise eye examinations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-soft-green rounded-full flex items-center justify-center flex-shrink-0">
                    <Eye className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20 min-h-[600px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Benefits of Computerized Eye Exams
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our computerized vision examination offers superior accuracy and precision compared to traditional
                methods, ensuring you receive the most accurate diagnosis and prescription.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
             <div className="relative-min-h-[400px]">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750593966/side-view-woman-getting-her-eyes-checked_1_tn1qaz.jpg"
                alt="Digital Eye Examination Process"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Technology Features */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Advanced Technology Features
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              State-of-the-art equipment ensuring precise and comfortable examinations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <Monitor className="w-10 h-10 text-gray-800" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Digital Precision</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced digital sensors provide measurements with exceptional accuracy and repeatability
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-10 h-10 text-gray-800" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Quick Results</h3>
              <p className="text-gray-600 leading-relaxed">
                Instant measurements and immediate results for faster diagnosis and treatment planning
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="w-10 h-10 text-gray-800" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Comprehensive Analysis</h3>
              <p className="text-gray-600 leading-relaxed">
                Complete evaluation of multiple eye parameters in a single, comfortable session
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20 min-h-[600px]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Experience Precision Eye Care</h3>
            <p className="text-gray-600 mb-6">
              Schedule your computerized vision examination today and discover the difference advanced technology makes
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Book Your Examination
              </Link>
              <a href="https://wa.me/917559455546" className="btn-secondary">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
