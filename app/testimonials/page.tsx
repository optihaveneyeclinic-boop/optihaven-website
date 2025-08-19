import Link from "next/link"
import { MessageSquare, Video, Star, Quote } from "lucide-react"

export default function TestimonialsPage() {
  const writtenTestimonials = [
    {
      name: "Priya S.",
      rating: 5,
      text: "Excellent service and very professional staff. The computerized eye examination was thorough and the doctor explained everything clearly. Highly recommended!",
      service: "Computerized Vision Examination",
    },
    {
      name: "Rajesh M.",
      rating: 5,
      text: "Had my cataract surgery here and the results are amazing. The doctor was very skilled and the post-operative care was exceptional. Thank you OptiHaven!",
      service: "Cataract Surgery",
    },
    {
      name: "Anita K.",
      rating: 5,
      text: "Great experience with contact lens fitting. The staff was patient and helped me choose the perfect lenses. Very satisfied with the service.",
      service: "Contact Lens Clinic",
    },
    {
      name: "Vikram P.",
      rating: 5,
      text: "Modern clinic with latest equipment. The dry eye treatment I received has significantly improved my comfort. Professional and caring team.",
      service: "Dry Eye Treatment",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Patient Testimonials</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hear from our satisfied patients about their experience with OptiHaven Eye Clinic & Optics. Your trust and
              satisfaction are our greatest achievements.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonial Categories */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Written Testimonials */}
            <Link href="/testimonials/written" className="group">
              <div className="card group-hover:scale-[1.02] transition-all duration-300 h-full text-center">
                <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mb-6 group-hover:bg-accent-green transition-colors">
                  <MessageSquare className="w-8 h-8 text-gray-800" />
                </div>
                <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-700 transition-colors">
                  Written Testimonials
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Read detailed reviews and experiences shared by our patients about their treatment journey and the
                  quality of care they received at our clinic.
                </p>
                <div className="flex items-center text-green-600 font-medium group-hover:text-green-700">
                  <span>Read Reviews</span>
                  <MessageSquare className="w-4 h-4 ml-2" />
                </div>
              </div>
            </Link>

            {/* Video Testimonials */}
            <Link href="/testimonials" className="group">
              <div className="card group-hover:scale-[1.02] transition-all duration-300 h-full">
                <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mb-6 group-hover:bg-accent-green transition-colors">
                  <Video className="w-8 h-8 text-gray-800" />
                </div>
                <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-700 transition-colors">
                  Video Testimonials
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Watch heartfelt video testimonials from our patients sharing their personal stories and expressing
                  gratitude for the care they received.
                </p>
                <div className="flex items-center text-green-600 font-medium group-hover:text-green-700">
                  <span>Watch Videos</span>
                  <Video className="w-4 h-4 ml-2" />
                </div>
              </div>
            </Link>
          </div>

          {/* Featured Written Testimonials */}
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">What Our Patients Say</h2>
            <p className="text-lg text-gray-600">Real experiences from real patients</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {writtenTestimonials.map((testimonial, index) => (
              <div key={index} className="card relative">
                <div className="absolute top-4 right-4">
                  <Quote className="w-8 h-8 text-soft-green opacity-50" />
                </div>
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed italic">"{testimonial.text}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">Patient Satisfaction</h2>
            <p className="text-lg text-gray-600">Numbers that reflect our commitment to excellence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gray-800">98%</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">Patient Satisfaction</h3>
              <p className="text-gray-600">Highly satisfied patients</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gray-800">5000+</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">Patients Treated</h3>
              <p className="text-gray-600">Successful treatments</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gray-800">4.9</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">Average Rating</h3>
              <p className="text-gray-600">Out of 5 stars</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gray-800">95%</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">Referral Rate</h3>
              <p className="text-gray-600">Patients refer others</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-soft-green/20 rounded-2xl p-8">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Join Our Satisfied Patients</h3>
            <p className="text-gray-600 mb-6">
              Experience the same quality care that our patients rave about. Book your appointment today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Book Your Appointment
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
