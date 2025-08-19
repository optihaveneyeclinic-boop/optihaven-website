import Link from "next/link"
import Image from "next/image"
import {
  ArrowLeft,
  Eye,
  Users,
  Star,
  CheckCircle,
  Sparkles,
  Glasses,
  Palette,
  Shield,
  Clock,
  User,
  GraduationCap,
  Briefcase,
  Zap,
  Heart,
  Phone,
} from "lucide-react"

export default function SpectacleCountersPage() {
  const frameTypes = [
    {
      title: "Branded Frames (Indian & International)",
      description: "Premium quality frames from trusted global and local brands",
      icon: Star,
    },
    {
      title: "Kids' Eyewear",
      description: "Durable, comfortable, and fun frames designed specifically for children",
      icon: Heart,
    },
    {
      title: "Formal & Elegant Styles",
      description: "Professional and sophisticated frames for business and formal occasions",
      icon: Briefcase,
    },
    {
      title: "Fashion-Forward Frames",
      description: "Trendy and stylish designs that make a fashion statement",
      icon: Palette,
    },
    {
      title: "Photochromic & Sunglass Options",
      description: "Adaptive lenses and stylish sunglasses for all-day comfort",
      icon: Shield,
    },
  ]

  const lensTypes = [
    {
      title: "Single Vision",
      description: "Clear vision correction for distance or near vision needs",
      icon: Eye,
    },
    {
      title: "Bifocal",
      description: "Two-zone lenses for both distance and reading vision",
      icon: Glasses,
    },
    {
      title: "Progressive (Multifocal)",
      description: "Seamless transition between distance, intermediate, and near vision",
      icon: Zap,
    },
    {
      title: "Antiglare & Blue Cut Lenses",
      description: "Reduce glare and protect against harmful blue light from screens",
      icon: Shield,
    },
    {
      title: "Night Vision Lenses",
      description: "Enhanced clarity and reduced glare for nighttime driving",
      icon: Clock,
    },
    {
      title: "Scratch-Resistant & UV-Protective Coatings",
      description: "Durable protection for long-lasting lens clarity and eye safety",
      icon: Star,
    },
  ]

  const whyChooseUs = [
    "Expert advice based on your prescription and lifestyle needs",
    "Personal frame styling help to find your perfect look",
    "On-site fitting and adjustments for optimal comfort",
    "Comprehensive post-sale support and maintenance",
    "Wide range from budget-friendly to premium options",
    "Quality assurance and warranty on all products",
  ]

  const targetCustomers = [
    {
      title: "Children with Refractive Errors",
      description: "Specialized pediatric eyewear with durability and comfort in mind",
      icon: Heart,
    },
    {
      title: "Students & Professionals with Screen Use",
      description: "Blue light protection and ergonomic designs for digital lifestyles",
      icon: GraduationCap,
    },
    {
      title: "Patients Updating Prescriptions",
      description: "Seamless transition to new prescriptions with expert guidance",
      icon: CheckCircle,
    },
    {
      title: "Senior Citizens",
      description: "Bifocal and multifocal solutions for age-related vision changes",
      icon: User,
    },
    {
      title: "Style-Conscious Individuals",
      description: "Fashion-forward eyewear that combines style with optical excellence",
      icon: Palette,
    },
  ]

  const serviceFeatures = [
    {
      icon: Eye,
      title: "Prescription Accuracy",
      description: "Precise lens crafting based on your exact prescription requirements",
    },
    {
      icon: Users,
      title: "Personal Consultation",
      description: "One-on-one styling advice to find frames that suit your face and lifestyle",
    },
    {
      icon: Star,
      title: "Quality Assurance",
      description: "Premium materials and rigorous quality checks for lasting satisfaction",
    },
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
            <span className="text-gray-900">Spectacle Counters</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-4">
                  <Glasses className="w-8 h-8 text-gray-800" />
                </div>
                <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-green-600">Spectacle Counters</h1>
              </div>
              <p className="text-xl text-gray-700 mb-8 font-light">Style Meets Clarity at OptiHaven</p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                At OptiHaven Eye Clinic & Optics, we offer a complete eyewear experience that combines expert eye care
                with an extensive selection of frames and lenses. From prescription accuracy to personal style, we help
                you find the perfect eyewear solution that matches your unique vision needs and lifestyle preferences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary">
                  Explore Eyewear
                </Link>
                <a href="tel:+917559455546" className="btn-secondary flex items-center justify-center">
                  <Phone className="w-4 h-4 mr-2" />
                  Call for Consultation
                </a>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750590381/family-inside-optical-store_igdvgm.webp"
                alt="Modern spectacle display with various frame styles"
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

      {/* Wide Range of Frames */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Glasses className="w-6 h-6 text-gray-800" />
              </div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                A Wide Range of Frames for Every Face
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our extensive collection of frames designed to suit every style preference, age group, and
              lifestyle requirement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {frameTypes.map((frame, index) => (
              <div key={index} className="card hover:shadow-xl transition-shadow duration-300">
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-4">
                    <frame.icon className="w-8 h-8 text-gray-800" />
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-gray-900 mb-4">{frame.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{frame.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-soft-green/20 rounded-xl p-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Sparkles className="w-4 h-4 text-gray-800" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900">Perfect Fit Guarantee</h3>
            </div>
            <p className="text-gray-700 text-lg">
              Our expert team ensures every frame is perfectly fitted to your face shape, prescription needs, and
              personal style preferences for maximum comfort and visual clarity.
            </p>
          </div>
        </div>
      </section>

      {/* Premium Lenses */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Eye className="w-6 h-6 text-gray-800" />
              </div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                Premium Lenses to Match Your Lifestyle
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our comprehensive range of high-quality lenses designed to meet your specific vision
              requirements and daily activities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lensTypes.map((lens, index) => (
              <div key={index} className="card hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0">
                    <lens.icon className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg font-bold text-gray-900 mb-2">{lens.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{lens.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {serviceFeatures.map((feature, index) => (
              <div key={index} className="card text-center hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-gray-800" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Spectacle Counter */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                  <Star className="w-6 h-6 text-gray-800" />
                </div>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                  Why Choose Our Spectacle Counter?
                </h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Our spectacle counter combines clinical expertise with fashion-forward styling to provide you with an
                unmatched eyewear experience. We go beyond just selling glasses – we create vision solutions.
              </p>
              <div className="space-y-4">
                {whyChooseUs.map((reason, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-3 h-3 text-gray-800" />
                    </div>
                    <p className="text-gray-700">{reason}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-green-50 rounded-xl border-l-4 border-green-500">
                <p className="text-green-800 font-medium">
                  <strong>Our Promise:</strong> Every pair of glasses we create is backed by our commitment to quality,
                  comfort, and your complete satisfaction. Your vision is our priority.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750788783/man-looking-new-glasses-optometrist_1_pol38e.jpg"
                alt="Professional optician helping customer choose frames"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-green-200 rounded-full opacity-30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Should Visit */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Users className="w-6 h-6 text-gray-800" />
              </div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                Who Should Visit Our Spectacle Counter?
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our eyewear solutions cater to diverse needs, ensuring everyone finds the perfect glasses for their
              lifestyle and vision requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {targetCustomers.map((customer, index) => (
              <div key={index} className="card hover:shadow-xl transition-shadow duration-300">
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-4">
                    <customer.icon className="w-8 h-8 text-gray-800" />
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-gray-900 mb-4">{customer.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{customer.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 rounded-xl p-8 text-center">
            <h3 className="font-playfair text-xl font-bold text-gray-900 mb-4">Complete Eyewear Solutions</h3>
            <p className="text-gray-700 text-lg">
              Whether you're getting your first pair of glasses or updating your current prescription, our team provides
              personalized guidance to ensure you get the perfect eyewear solution for your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Eyewear Journey */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Your Eyewear Selection Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience our comprehensive approach to finding your perfect eyewear solution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">1</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Prescription Review</h3>
              <p className="text-gray-600 leading-relaxed">
                We carefully review your prescription and discuss your vision needs and lifestyle requirements
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">2</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Frame Selection</h3>
              <p className="text-gray-600 leading-relaxed">
                Browse our extensive collection with expert guidance to find frames that suit your face and style
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">3</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Lens Customization</h3>
              <p className="text-gray-600 leading-relaxed">
                Choose the right lens type and coatings based on your activities and preferences
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">4</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Perfect Fitting</h3>
              <p className="text-gray-600 leading-relaxed">
                Professional fitting and adjustments ensure optimal comfort and visual performance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Special Features */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750590394/boy-with-spectacle-looking-snellen-chart-while-doctor-s-hand-pointing-chart_h8euy8.jpg"
                alt="Premium eyewear collection display"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                  <Star className="w-6 h-6 text-gray-800" />
                </div>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                  Premium Eyewear Experience
                </h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                At OptiHaven, we believe that choosing eyewear should be an enjoyable and informative experience. Our
                modern spectacle counter combines the latest in optical technology with personalized service.
              </p>
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                      <Palette className="w-4 h-4 text-gray-800" />
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-gray-900">Style Consultation</h3>
                  </div>
                  <p className="text-gray-700">
                    Our style experts help you choose frames that complement your face shape, skin tone, and personal
                    style preferences.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                      <CheckCircle className="w-4 h-4 text-gray-800" />
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-gray-900">Professional Fitting</h3>
                  </div>
                  <p className="text-gray-700">
                    Precise measurements and adjustments ensure your glasses fit perfectly and provide optimal visual
                    comfort.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                      <Shield className="w-4 h-4 text-gray-800" />
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-gray-900">Ongoing Support</h3>
                  </div>
                  <p className="text-gray-700">
                    We provide maintenance, adjustments, and support throughout the life of your eyewear investment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-soft-green/20 rounded-2xl p-8">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Ready to Find Your Perfect Eyewear?</h3>
            <p className="text-gray-600 mb-6">
              Visit our spectacle counter and discover the perfect combination of style, comfort, and clarity. Our
              expert team is ready to help you find eyewear that enhances both your vision and your look.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Visit Our Counter
              </Link>
              <a href="tel:+917559455546" className="btn-secondary flex items-center justify-center">
                <Phone className="w-4 h-4 mr-2" />
                Call: +91 7559455546
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
