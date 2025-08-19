import Link from "next/link"
import Image from "next/image"
import {
  ArrowLeft,
  Eye,
  Users,
  Shield,
  CheckCircle,
  Heart,
  Sparkles,
  Contact,
  Droplets,
  Glasses,
  Clock,
  GraduationCap,
  Briefcase,
  Zap,
  Palette,
  Phone,
} from "lucide-react"

export default function ContactLensClinicsPage() {
  const lensTypes = [
    {
      title: "Soft Contact Lenses",
      description: "Comfortable for daily wear, ideal for most vision correction needs",
      icon: Droplets,
      features: ["Daily comfort", "Easy adaptation", "Wide prescription range", "Breathable materials"],
    },
    {
      title: "Toric Lenses",
      description: "Specifically designed for patients with astigmatism to provide stable, clear vision",
      icon: Eye,
      features: ["Astigmatism correction", "Stable positioning", "Clear, crisp vision", "All-day comfort"],
    },
    {
      title: "Bifocal Contact Lenses",
      description: "Perfect for presbyopia; see clearly both near and far without switching glasses",
      icon: Glasses,
      features: ["Multifocal design", "Near & distance vision", "No reading glasses needed", "Seamless transition"],
    },
    {
      title: "Cosmetic Lenses",
      description: "Change or enhance your eye color with safe, stylish options—available in subtle and bold shades",
      icon: Palette,
      features: ["Color enhancement", "Natural appearance", "Safe materials", "Various shades available"],
    },
  ]

  const fittingServices = [
    "Careful assessment of your prescription and eye shape",
    "Trial fittings to ensure comfort and correct fit",
    "Comprehensive lens training for new users",
    "Lifestyle-based guidance (student, professional, sportsperson, etc.)",
    "Follow-up appointments to monitor adaptation",
    "Personalized wearing schedule recommendations",
  ]

  const whyChooseUs = [
    {
      icon: Users,
      title: "Personalized Attention",
      description: "Trained eye care professionals provide individual attention to each patient",
    },
    {
      icon: Heart,
      title: "Eye Health Focus",
      description: "We prioritize your eye health and long-term lens compatibility",
    },
    {
      icon: Shield,
      title: "Comprehensive Training",
      description: "Step-by-step instructions on lens wear, cleaning, and hygiene practices",
    },
    {
      icon: Sparkles,
      title: "Wide Variety",
      description: "Daily, monthly, extended-wear, and cosmetic lenses to suit every need",
    },
  ]

  const careInstructions = [
    {
      title: "Proper Cleaning and Storage",
      description: "Use recommended solutions and store lenses in fresh solution daily",
      icon: Shield,
    },
    {
      title: "Hand Hygiene",
      description: "Always wash and dry hands thoroughly before handling contact lenses",
      icon: Heart,
    },
    {
      title: "Replacement Schedule",
      description: "Follow prescribed replacement timeline for lenses and cases",
      icon: Clock,
    },
    {
      title: "Warning Signs",
      description: "Remove lenses immediately if you experience pain, redness, or vision changes",
      icon: Eye,
    },
  ]

  const lifestyleCategories = [
    {
      title: "Students",
      description: "Long-wearing comfort for study sessions and active campus life",
      icon: GraduationCap,
      recommendation: "Daily disposables for convenience and hygiene",
    },
    {
      title: "Professionals",
      description: "All-day comfort for office work and business meetings",
      icon: Briefcase,
      recommendation: "Monthly lenses with blue light protection",
    },
    {
      title: "Athletes",
      description: "Secure fit and clear vision during sports and physical activities",
      icon: Zap,
      recommendation: "Soft lenses with excellent stability",
    },
    {
      title: "Fashion Enthusiasts",
      description: "Style enhancement with colored and cosmetic contact options",
      icon: Palette,
      recommendation: "Cosmetic lenses in various colors and designs",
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
            <span className="text-gray-900">Contact Lens Clinics</span>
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
                  <Contact className="w-8 h-8 text-gray-800" />
                </div>
                <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-green-600">Contact Lens Clinics</h1>
              </div>
              <p className="text-xl text-gray-700 mb-8 font-light">Vision Freedom with Comfort</p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                At OptiHaven Eye Clinic & Optics, we understand that clear vision should come with comfort and
                convenience. Our Contact Lens Clinic offers personalized lens fitting and care tailored to your vision
                prescription and lifestyle, ensuring you experience the freedom and flexibility that contact lenses
                provide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary">
                  Schedule Fitting
                </Link>
                <a href="tel:+917559455546" className="btn-secondary flex items-center justify-center">
                  <Phone className="w-4 h-4 mr-2" />
                  Call for Consultation
                </a>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750590382/man-holding-eye-contact_yfly59.jpg"
                alt="Professional contact lens fitting consultation"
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

      {/* Types of Contact Lenses */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Contact className="w-6 h-6 text-gray-800" />
              </div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                Types of Contact Lenses We Offer
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our comprehensive range of contact lenses designed to meet every vision need and lifestyle
              preference
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {lensTypes.map((lens, index) => (
              <div key={index} className="card hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0">
                    <lens.icon className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-bold text-gray-900 mb-4">{lens.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{lens.description}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {lens.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-[#d3e4cd] rounded-full"></div>
                          <span className="text-sm text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-soft-green/20 rounded-xl p-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Eye className="w-4 h-4 text-gray-800" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900">Perfect Lens for Every Need</h3>
            </div>
            <p className="text-gray-700 text-lg">
              Our expert team will help you choose the ideal contact lens type based on your prescription, eye health,
              and daily activities for optimal comfort and vision clarity.
            </p>
          </div>
        </div>
      </section>

      {/* Expert Lens Fitting */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750615616/26414_lwe0u5.jpg"
                alt="Professional contact lens fitting process"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-200 rounded-full opacity-30"></div>
            </div>
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                  <Users className="w-6 h-6 text-gray-800" />
                </div>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                  Expert Lens Fitting & Consultation
                </h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Our comprehensive fitting process ensures that your contact lenses provide optimal comfort, vision
                clarity, and eye health. We take the time to understand your needs and guide you through every step.
              </p>
              <div className="space-y-4">
                {fittingServices.map((service, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-3 h-3 text-gray-800" />
                    </div>
                    <p className="text-gray-700">{service}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                <p className="text-blue-800 font-medium">
                  <strong>First-Time Users:</strong> We provide extra time and attention for new contact lens wearers,
                  ensuring you feel confident and comfortable with your lenses from day one.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose OptiHaven */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Sparkles className="w-6 h-6 text-gray-800" />
              </div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                Why OptiHaven for Contact Lenses?
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the difference of professional contact lens care with our patient-centered approach
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((reason, index) => (
              <div key={index} className="card text-center hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                  <reason.icon className="w-8 h-8 text-gray-800" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-4">{reason.title}</h3>
                <p className="text-gray-600 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-green-50 rounded-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                    <Eye className="w-4 h-4 text-gray-800" />
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-gray-900">Lifestyle-Based Recommendations</h3>
                </div>
                <p className="text-gray-700">
                  We consider your daily activities, work environment, and personal preferences to recommend the most
                  suitable contact lens type and wearing schedule.
                </p>
              </div>
              <div>
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                    <CheckCircle className="w-4 h-4 text-gray-800" />
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-gray-900">Ongoing Support</h3>
                </div>
                <p className="text-gray-700">
                  Our relationship doesn't end with the fitting. We provide continuous support, regular check-ups, and
                  adjustments as needed to ensure your long-term comfort.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Categories */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Contact Lenses for Every Lifestyle
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We understand that different lifestyles require different contact lens solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {lifestyleCategories.map((category, index) => (
              <div key={index} className="card text-center hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-4">
                  <category.icon className="w-8 h-8 text-gray-800" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">{category.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{category.description}</p>
                <div className="bg-soft-green/20 rounded-lg p-3">
                  <p className="text-sm font-semibold text-gray-800 mb-1">Recommended:</p>
                  <p className="text-gray-700 text-sm">{category.recommendation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Lens Care & Hygiene */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Shield className="w-6 h-6 text-gray-800" />
              </div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                Contact Lens Care & Hygiene
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Proper care and hygiene are essential for comfortable, safe contact lens wear and optimal eye health
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {careInstructions.map((instruction, index) => (
              <div key={index} className="card hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0">
                    <instruction.icon className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">{instruction.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{instruction.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-red-50 rounded-xl p-8 border-l-4 border-red-500">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Eye className="w-4 h-4 text-gray-800" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900">Important Safety Guidelines</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ul className="space-y-2 text-red-800">
                <li className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-2 h-2 text-gray-800" />
                  </div>
                  <span>Never use tap water to clean or store lenses</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-2 h-2 text-gray-800" />
                  </div>
                  <span>Don't sleep in lenses unless specifically designed for it</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-2 h-2 text-gray-800" />
                  </div>
                  <span>Replace lens cases every 3 months</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-2 h-2 text-gray-800" />
                  </div>
                  <span>Never share contact lenses with others</span>
                </li>
              </ul>
              <ul className="space-y-2 text-red-800">
                <li className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-2 h-2 text-gray-800" />
                  </div>
                  <span>Remove lenses if eyes become red or irritated</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-2 h-2 text-gray-800" />
                  </div>
                  <span>Don't wear lenses while swimming or showering</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-2 h-2 text-gray-800" />
                  </div>
                  <span>Follow the prescribed replacement schedule</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-2 h-2 text-gray-800" />
                  </div>
                  <span>Schedule regular eye exams with your eye care professional</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Lens Journey */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Your Contact Lens Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From consultation to confident daily wear, we guide you through every step
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">1</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Initial Consultation</h3>
              <p className="text-gray-600 leading-relaxed">
                Comprehensive eye exam and discussion of your vision needs and lifestyle requirements
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">2</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Lens Selection & Fitting</h3>
              <p className="text-gray-600 leading-relaxed">
                Professional fitting with trial lenses to ensure optimal comfort and vision clarity
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">3</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Training & Education</h3>
              <p className="text-gray-600 leading-relaxed">
                Hands-on training for insertion, removal, and proper care techniques
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">4</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Ongoing Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Regular follow-ups and support to ensure continued comfort and eye health
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits of Contact Lenses */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                  <Sparkles className="w-6 h-6 text-gray-800" />
                </div>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                  Benefits of Contact Lenses
                </h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Experience the freedom and convenience that contact lenses offer for your active lifestyle and daily
                activities.
              </p>
              <div className="space-y-6">
                <div className="bg-soft-green/10 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                      <Eye className="w-4 h-4 text-gray-800" />
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-gray-900">Natural Field of Vision</h3>
                  </div>
                  <p className="text-gray-700">
                    No frames to obstruct your peripheral vision, providing a more natural visual experience.
                  </p>
                </div>
                <div className="bg-soft-green/10 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                      <Zap className="w-4 h-4 text-gray-800" />
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-gray-900">Active Lifestyle Freedom</h3>
                  </div>
                  <p className="text-gray-700">
                    Perfect for sports, exercise, and outdoor activities without worrying about glasses slipping or
                    breaking.
                  </p>
                </div>
                <div className="bg-soft-green/10 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                      <Droplets className="w-4 h-4 text-gray-800" />
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-gray-900">Weather Independence</h3>
                  </div>
                  <p className="text-gray-700">
                    No fogging up in rain or temperature changes, and no water spots to clean off.
                  </p>
                </div>
                <div className="bg-soft-green/10 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                      <Palette className="w-4 h-4 text-gray-800" />
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-gray-900">Style Flexibility</h3>
                  </div>
                  <p className="text-gray-700">
                    Wear any sunglasses, change your eye color with cosmetic lenses, and enjoy makeup freedom.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750590392/high-angle-eye-care-products_si16iy.jpg"
                alt="Happy contact lens wearer enjoying active lifestyle"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Ready to Experience Vision Freedom?</h3>
            <p className="text-gray-600 mb-6">
              Choose vision flexibility without compromise. Schedule your contact lens consultation today and discover
              the comfort and convenience of properly fitted contact lenses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Schedule Consultation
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
