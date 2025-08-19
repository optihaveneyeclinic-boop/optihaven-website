import Link from "next/link"
import { Star, ExternalLink, ChevronLeft } from "lucide-react"

export default function WrittenTestimonialsPage() {
  const testimonials = [
    {
      name: "Ashwini Gomade",
      timeAgo: "2 months ago",
      rating: 5,
      text: "The best treatment and perfect vision number got for my mom from Dr Kanchan Lokande. She took personal care and was very polite. She is very knowledgeable and explains the diagnosis well. Thank you so much 🙏",
    },
    {
      name: "Sanju Kumari",
      timeAgo: "1 month ago",
      rating: 5,
      text: "This is the best eye care centre in Punawale! My mom had cataract surgery there, and it went really well. The team took great care of her and treated her with lots of respect.",
    },
    {
      name: "Rashida Chaus",
      timeAgo: "1 month ago",
      rating: 5,
      text: "Excellent diagnostic and treatment. Dr. Kanchan Lokhande mam is very soft spoken, understands the problem really well and provides accurate treatment. Best eye specialist in Punawale.",
    },
    {
      name: "SANKET SUDAKE",
      timeAgo: "3 months ago",
      rating: 5,
      text: "Brought my father for an eye checkup, and we were very happy with the service. The doctor was kind and explained the diagnosis thoroughly. The spectacles prescribed are perfect. Highly recommended for elderly patients!",
    },
    {
      name: "Jalidaar Jadhav",
      timeAgo: "1 month ago",
      rating: 5,
      text: "I really loved my fast checkup at Optihaven. Even though it was quick, it didn't feel rushed. The doctor was very efficient, making sure to thoroughly explain every detail about my eye health.",
    },
    {
      name: "Parag Karande",
      timeAgo: "3 months ago",
      rating: 5,
      text: "My mother had cataract surgery by Dr. Kanchan, and it was a smooth process. The doctor was very supportive, and now her vision is perfect!",
    },
    {
      name: "Amruta Patole",
      timeAgo: "3 months ago",
      rating: 5,
      text: "Visited Optihaven for my first eye checkup, and I'm really impressed! The doctor took time to explain everything in detail. Highly recommended for anyone looking for a reliable eye specialist!",
    },
    {
      name: "Nandkumar Akade",
      timeAgo: "3 months ago",
      rating: 5,
      text: "I got my eyes tested, and my prescription was spot on! The glasses were ready quickly, and my vision feels sharper than ever. Excellent service and accuracy!",
    },
    {
      name: "Karuna Pardeshi",
      timeAgo: "2 months ago",
      rating: 5,
      text: "I went for an eye checkup and got new glasses. The doctor was very nice and explained everything in a simple way. My vision is much better now!",
    },
    {
      name: "Pradip Chande",
      timeAgo: "2 months ago",
      rating: 5,
      text: "I am extremely happy with my improved vision. She is excellent eye doctor, very confident and very knowledgeable.",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-green-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/testimonials" className="hover:text-green-600 transition-colors">
              Testimonials
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Written Testimonials</span>
          </nav>
        </div>
      </div>

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          href="/testimonials"
          className="inline-flex items-center text-green-600 hover:text-green-700 transition-colors mb-6"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to Testimonials
        </Link>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Written Testimonials</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Read what our patients have to say about their experience at OptiHaven Eye Clinic & Optics. Your trust and
              satisfaction inspire us every day.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                {/* Header with name and time */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{testimonial.name}</h3>
                    <p className="text-sm text-gray-500">{testimonial.timeAgo}</p>
                  </div>
                  {/* Star Rating */}
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-gray-700 leading-relaxed italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>

          {/* Google Reviews Button */}
          <div className="text-center">
            <a
              href="https://maps.app.goo.gl/54romJy3Knxi4dpV9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              <span className="mr-2">See More Reviews on Google</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">Patient Satisfaction</h2>
            <p className="text-lg text-gray-600">Numbers that reflect our commitment to excellence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gray-800">4.9</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">Google Rating</h3>
              <p className="text-gray-600">Out of 5 stars</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gray-800">100+</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">Happy Reviews</h3>
              <p className="text-gray-600">Positive feedback</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gray-800">98%</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">Satisfaction Rate</h3>
              <p className="text-gray-600">Highly satisfied patients</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-soft-green/20 rounded-2xl p-8">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Experience the Same Quality Care</h3>
            <p className="text-gray-600 mb-6">
              Join our satisfied patients and experience the exceptional eye care that has earned us these wonderful
              reviews.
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
