import Link from "next/link"
import Image from "next/image"
import {
  Eye,
  Stethoscope,
  Glasses,
  Users,
  Calendar,
  MessageCircle,
  Instagram,
  Facebook,
  ArrowRight,
} from "lucide-react"

export default function HomePage() {
  const services = [
    {
      icon: Eye,
      title: "Computerized Vision Examination",
      description: "Advanced digital eye testing with precision technology",
      href: "/services/computerized-vision-examination",
    },
    {
      icon: Stethoscope,
      title: "General Ophthalmology",
      description: "Comprehensive eye care for all ages and conditions",
      href: "/services/general-ophthalmology",
    },
    {
      icon: Glasses,
      title: "Cataract Surgery",
      description: "Advanced surgical techniques for clear vision",
      href: "/services/cataract-surgery",
    },
    {
      icon: Users,
      title: "Myopia Clinic",
      description: "Specialized care for nearsightedness management",
      href: "/services/myopia-clinic",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-soft-green/20 to-cream py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dn4ioif1h/image/upload/v1750588817/IMG-20250129-WA0105-removebg-preview_iuek5r.png')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Welcome to{" "}
                <span className="bg-clip-text bg-gradient-to-r from-green-800 to-green-800 text-green-600">
                  OptiHaven
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-8 font-light">Where Clarity Meets Care</p>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Experience world-class eye care with advanced technology and compassionate service. Your vision is our
                mission.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/contact" className="btn-primary inline-flex items-center justify-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Book Appointment</span>
                </Link>
                <a
                  href="https://wa.me/917559455546"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="relative h-96 bg-[url('https://res.cloudinary.com/dn4ioif1h/image/upload/v1751214789/eye-checkup_kqn4jf.webp')] bg-cover bg-center">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-dark-green rounded-full opacity-80 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-dark-green rounded-full opacity-60 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Expert Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive eye care solutions using the latest technology and techniques
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Link key={index} href={service.href} className="group">
                <div className="card group-hover:scale-105 transition-transform duration-300 text-center">
                  <div className="w-16 h-16 bg-dark-green rounded-full flex items-center mb-6 group-hover:bg-dark-green transition-colors text-center justify-center mx-auto">
                    <service.icon className="w-8 h-8 text-gray-800" />
                  </div>
                  <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  <div className="flex items-center text-green-600 font-medium group-hover:text-green-700">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Why Choose OptiHaven?</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-soft-green rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold text-gray-800">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Advanced Technology</h3>
                    <p className="text-gray-600">State-of-the-art equipment for precise diagnosis and treatment</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-soft-green rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold text-gray-800">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Expert Care</h3>
                    <p className="text-gray-600">Experienced professionals dedicated to your vision health</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-soft-green rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold text-gray-800">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Patient-Centered Approach</h3>
                    <p className="text-gray-600">Personalized care tailored to your unique needs</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750594472/woman-getting-eye-exam-ophthalmologist-office_1_1_xp4hui.jpg"
                alt="Modern Eye Examination"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Social Media & CTA */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Connect With Us</h2>
          <p className="text-lg text-gray-600 mb-8">
            Follow us on social media for eye care tips, updates, and health awareness
          </p>

          <div className="flex justify-center space-x-6 mb-10">
            <a
              href="https://www.instagram.com/optihaven_eye_clinic"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300"
            >
              <Instagram className="w-5 h-5" />
              <span>@optihaven_eye_clinic</span>
            </a>
            
          </div>

          <div className="bg-soft-green/20 rounded-2xl p-8">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Ready to See Clearly?</h3>
            <p className="text-gray-600 mb-6">
              Book your appointment today and take the first step towards better vision
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Schedule Consultation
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
