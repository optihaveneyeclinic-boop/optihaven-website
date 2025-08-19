import Image from "next/image"
import { Heart, Eye, Shield, Users, Award, Clock } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Care",
      description: "Compassionate and personalized attention for every patient",
    },
    {
      icon: Eye,
      title: "Precision",
      description: "Accurate diagnosis and treatment with advanced technology",
    },
    {
      icon: Shield,
      title: "Technology",
      description: "State-of-the-art equipment for superior eye care",
    },
    {
      icon: Users,
      title: "Trust",
      description: "Building lasting relationships through reliable service",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              About OptiHaven Eye Clinic & Optics
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Dedicated to providing exceptional eye care services with a perfect blend of advanced technology, expert
              knowledge, and compassionate care.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  OptiHaven Eye Clinic & Optics was founded with a simple yet powerful vision: to provide world-class
                  eye care services that help people see better and live brighter. Located in the heart of Punawale, we
                  serve the community with dedication and expertise.
                </p>
                <p>
                  Our clinic combines cutting-edge technology with personalized care, ensuring that every patient
                  receives the attention and treatment they deserve. From routine eye examinations to complex surgical
                  procedures, we are committed to excellence in everything we do.
                </p>
                <p>
                  We believe that clear vision is fundamental to a quality life, and our team works tirelessly to help
                  our patients achieve and maintain optimal eye health throughout their lives.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750588817/IMG-20250129-WA0105-removebg-preview_iuek5r.png"
                alt="OptiHaven Clinic Interior"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-soft-green rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="card">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-gray-800" />
              </div>
              <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide comprehensive, compassionate, and cutting-edge eye care services that enhance the quality of
                life for our patients. We strive to deliver personalized treatment plans using the latest technology
                while maintaining the highest standards of medical excellence and patient satisfaction.
              </p>
            </div>
            <div className="card">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-gray-800" />
              </div>
              <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading eye care center in our region, recognized for our commitment to innovation,
                excellence, and patient-centered care. We envision a future where everyone has access to superior eye
                care services that help them see clearly and live life to the fullest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at OptiHaven
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6 bg-[rgba(88,148,247,1)] bg-[rgba(22,163,74,1)] bg-slate-600 bg-[rgba(22,163,74,1)] bg-[rgba(22,163,74,1)] bg-[rgba(22,163,74,1)] bg-[rgba(204,224,205,1)] bg-[rgba(17,24,39,1)] bg-[rgba(204,224,205,1)] bg-[rgba(204,224,205,1)] bg-[rgba(156,202,163,1)] bg-[rgba(174,209,179,1)] bg-[rgba(156,206,164,1)] bg-[rgba(96,187,111,1)] bg-[rgba(102,192,117,1)] bg-[rgba(96,189,111,1)] bg-[rgba(26,177,50,1)] bg-[rgba(198,241,205,1)] bg-[rgba(171,207,177,1)] bg-[rgba(155,184,160,1)] bg-[rgba(47,61,49,1)] bg-[rgba(82,187,101,1)] bg-[rgba(113,162,122,1)] bg-[rgba(146,180,152,1)] bg-[rgba(145,179,150,1)] bg-[rgba(123,162,129,1)] bg-[rgba(30,42,32,1)] bg-[rgba(33,46,35,1)] bg-[rgba(163,202,169,1)] bg-[rgba(167,206,173,1)] bg-[rgba(168,207,174,1)] bg-[rgba(123,175,130,1)] bg-[rgba(154,177,157,1)] bg-[rgba(0,0,0,1)] bg-[rgba(0,0,0,1)] bg-[rgba(165,138,138,1)] bg-slate-600">
                  <value.icon className="w-10 h-10 text-gray-800" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About the Doctor */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750595259/WhatsApp_Image_2025-06-22_at_5.56.21_PM_plcrke.jpg"
                alt="Dr. Kanchan Lokhande"
                width={400}
                height={500}
                className="rounded-2xl shadow-xl mx-auto"
              />
            </div>
            <div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Meet Our Expert </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Dr.Kanchan is an experienced ophthalmologists and optometrists who brings together years of expertise in
                  comprehensive eye care. With advanced training in the latest diagnostic and treatment techniques, She is committed to providing the highest quality care.
                </p>
                <p>
                  We believe in continuous learning and staying updated with the latest developments in ophthalmology to
                  ensure our patients receive the most effective and innovative treatments available.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-soft-green" />
                    <span className="text-sm">Years of Experience</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Award className="w-5 h-5 text-soft-green" />
                    <span className="text-sm">Board Certified</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-soft-green" />
                    <span className="text-sm">Thousands Treated</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Heart className="w-5 h-5 text-soft-green" />
                    <span className="text-sm">Patient-Focused</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Photos */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Modern Facility</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Take a look at our state-of-the-art clinic designed for your comfort and care
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
