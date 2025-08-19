import Link from "next/link"
import Image from "next/image"
import { Images, Video, ArrowRight } from "lucide-react"

export default function GalleryPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Our Gallery</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Take a visual tour of our modern clinic, advanced equipment, and the caring environment we've created for
              our patients.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Categories */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Images Gallery */}
            <Link href="/gallery" className="group">
              <div className="card group-hover:scale-[1.02] transition-all duration-300 h-full">
                <div className="relative h-64 mb-6 rounded-xl overflow-hidden">
                  <Image
                    src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750590072/WhatsApp_Image_2025-06-22_at_4.22.26_PM_ox1qmy.jpg"
                    alt="Clinic Images Gallery"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 bg-soft-green rounded-full flex items-center justify-center">
                      <Images className="w-6 h-6 text-gray-800" />
                    </div>
                  </div>
                </div>
                <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-700 transition-colors">
                  Images Gallery
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Explore our modern clinic interior, state-of-the-art equipment, comfortable patient areas, and our
                  professional team at work providing exceptional eye care.
                </p>
                <div className="flex items-center text-green-600 font-medium group-hover:text-green-700">
                  <span>View Images</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Videos Gallery */}
            <Link href="/gallery" className="group">
              <div className="card group-hover:scale-[1.02] transition-all duration-300 h-full">
                <div className="relative h-64 mb-6 rounded-xl overflow-hidden">
                  <Image
                    src="/placeholder.svg?height=300&width=500"
                    alt="Clinic Videos Gallery"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 bg-soft-green rounded-full flex items-center justify-center">
                      <Video className="w-6 h-6 text-gray-800" />
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white transition-colors">
                      <Video className="w-8 h-8 text-gray-800" />
                    </div>
                  </div>
                </div>
                <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-700 transition-colors">
                  Videos Gallery
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Watch our awareness reels, patient testimonials, virtual clinic walkthrough, and educational content
                  about eye health and our services.
                </p>
                <div className="flex items-center text-green-600 font-medium group-hover:text-green-700">
                  <span>Watch Videos</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Preview */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Featured Highlights</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A glimpse of our modern facility and the care we provide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
              title: "Modern Reception Area", 
              category: "Clinic Interior", 
              image: "https://res.cloudinary.com/dn4ioif1h/image/upload/v1750875827/WhatsApp_Image_2025-06-25_at_11.52.39_PM_rlgqsl.jpg", 
              },
              { 
              title: "Advanced Equipment", 
              category: "Technology", 
              image: "https://res.cloudinary.com/dn4ioif1h/image/upload/v1750590072/WhatsApp_Image_2025-06-22_at_4.22.26_PM_ox1qmy.jpg",
              },
              { 
              title: "Consultation Room", 
              category: "Patient Care",
              image: "https://res.cloudinary.com/dn4ioif1h/image/upload/v1750590072/WhatsApp_Image_2025-06-22_at_4.22.21_PM_y3fqdx.jpg",
               },
              { 
              title: "Eye Testing Equipment", 
              category: "Diagnostics",
              image: "https://res.cloudinary.com/dn4ioif1h/image/upload/v1750616974/doctor-preparing-ophthalmologist-s-office_1_m6yjqo.jpg",
               },
              { 
              title: "Spectacles Wall", 
              category: "Patient Comfort",
              image: "https://res.cloudinary.com/dn4ioif1h/image/upload/v1750876054/WhatsApp_Image_2025-06-22_at_4.22.34_PM_hzd0in.jpg",
               },
              { 
              title: "Our Logo", 
              category: "Logo",
              image: "https://res.cloudinary.com/dn4ioif1h/image/upload/v1750588817/IMG-20250129-WA0105-removebg-preview_iuek5r.png", 
               },
            ].map((item, index) => (
              <div key={index} className="relative group overflow-hidden rounded-xl shadow-lg">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-sm text-gray-200 mb-1">{item.category}</p>
                  <h3 className="font-playfair text-lg font-bold">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-soft-green/20 rounded-2xl p-8">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Experience Our Modern Facility</h3>
            <p className="text-gray-600 mb-6">
              Visit us to experience our state-of-the-art facility and compassionate care firsthand
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Schedule a Visit
              </Link>
              <a href="tel:+917559455546" className="btn-secondary">
                Call for Tour
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
