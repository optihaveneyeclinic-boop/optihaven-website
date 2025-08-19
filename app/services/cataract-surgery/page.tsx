import Link from "next/link"
import Image from "next/image"
import {
  ArrowLeft,
  Eye,
  Search,
  Scissors,
  ScanEye,
  Clock,
  HeartHandshake,
  CheckCircle,
  Star,
  Shield,
} from "lucide-react"

export default function CataractSurgeryPage() {
  const services = [
    {
      icon: Eye,
      title: "What Is a Cataract?",
      description:
        "A cataract is the clouding of the eye's natural lens, leading to blurred vision, glare, difficulty reading, and trouble seeing at night. It is common in aging but can also result from diabetes, trauma, or long-term steroid use.",
    },
    {
      icon: Search,
      title: "Thorough Diagnosis",
      description:
        "Digital eye testing tools to evaluate lens clarity, eye pressure, retina health, and overall vision before planning surgery.",
    },
    {
      icon: Scissors,
      title: "Customized Cataract Surgery",
      description:
        "We perform safe, blade-free, stitchless cataract surgery using phacoemulsification. Lens choices are tailored to your lifestyle.",
    },
    {
      icon: ScanEye,
      title: "Premium Intraocular Lenses (IOLs)",
      description:
        "We offer a variety of lenses including Monofocal, Multifocal, Toric (for astigmatism), and Blue light filtering lenses. We help you choose what's best.",
    },
    {
      icon: Clock,
      title: "Minimal Invasive, Day Care Procedure",
      description:
        "Fast, painless surgery completed in 15–20 minutes. Patients return home the same day with clear instructions.",
    },
    {
      icon: HeartHandshake,
      title: "Post-operative Care & Follow-up",
      description:
        "We offer clear instructions, eye drop plans, and check-ups to ensure healing and comfort after surgery.",
    },
  ]

  const warningSignsData = [
    "Blurred or foggy vision",
    "Glare and light sensitivity",
    "Night driving difficulty",
    "Faded or yellowed colors",
    "Frequent prescription changes",
    "Difficulty reading or recognizing faces",
    "Double vision in one eye",
    "Halos around lights",
  ]

  const benefits = [
    "Consultation by Dr. Kanchan Lokhande (Ophthalmologist & Eye Surgeon)",
    "Ethical opinion — we suggest surgery only when truly needed",
    "Phacoemulsification with advanced lens technology",
    "Personalized counseling and cost-effective options",
    "Clean, calming clinic environment in Punawale",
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
            <span className="text-gray-900">Cataract Surgery</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-playfair text-4xl sm:text-5xl font-bold mb-6 text-gray-900">Cataract Surgery</h1>
              <p className="text-xl text-gray-700 mb-4 font-light">Restore Clarity. Regain Confidence.</p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                At OptiHaven Eye Clinic & Optics, we specialize in advanced cataract diagnosis and surgery, offering
                tailored solutions using the latest technology. Our goal is not just to remove the cataract but to
                restore clear, confident, and comfortable vision — with minimal downtime and compassionate care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary">
                  Schedule Consultation
                </Link>
                <a href="tel:+917559455546" className="btn-secondary">
                  Call for Info
                </a>
              </div>
            </div>
            <div className="relative">
            <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750590382/AdobeStock_446547995-1024x683_wiv85e.webp"
                alt="Cataract Eye Examination at OptiHaven"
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

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Comprehensive Cataract Care
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From diagnosis to recovery, we provide complete cataract care with advanced technology and personalized
              attention
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-gray-800" />
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warning Signs Section */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                  Signs It's Time for Cataract Surgery
                </h2>
              </div>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                If you're experiencing any of these symptoms, it may be time to consider cataract surgery. Early
                intervention can significantly improve your quality of life.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {warningSignsData.map((sign, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">{sign}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-orange-50 rounded-xl border-l-4 border-orange-500">
                <p className="text-orange-800 font-medium">
                  <strong>Important:</strong> Don't wait until cataracts severely impact your daily activities. Early
                  treatment leads to better outcomes and faster recovery.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750598013/surgeons-wearing-surgical-loupes-while-performing-operation_1_onw3lo.jpg"
                alt="Cataract Vision Comparison"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-200 rounded-full opacity-30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* IOL Types Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Premium Intraocular Lens Options
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the right lens for your lifestyle and vision needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ScanEye className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-2">Monofocal IOLs</h3>
              <p className="text-gray-600 text-sm">Clear vision at one distance, typically for distance vision</p>
            </div>
            <div className="card text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ScanEye className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-2">Multifocal IOLs</h3>
              <p className="text-gray-600 text-sm">
                Clear vision at multiple distances, reducing dependence on glasses
              </p>
            </div>
            <div className="card text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ScanEye className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-2">Toric IOLs</h3>
              <p className="text-gray-600 text-sm">Corrects astigmatism while treating cataracts</p>
            </div>
            <div className="card text-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ScanEye className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-2">Blue Light Filtering</h3>
              <p className="text-gray-600 text-sm">Protects against harmful blue light from digital devices</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750590073/WhatsApp_Image_2025-06-22_at_4.22.17_PM_1_w1bwnc.jpg"
                alt="Dr. Kanchan Lokhande performing cataract surgery"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-soft-green rounded-full opacity-20"></div>
            </div>
            <div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Cataract Care at OptiHaven?
              </h2>
              <div className="space-y-4 mb-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-green-600">
                <div className="flex items-center mb-3">
                  <Star className="w-5 h-5 text-yellow-500 mr-2" />
                  <h3 className="font-playfair text-lg font-bold text-gray-900">Patient Promise</h3>
                </div>
                <p className="text-gray-600 italic">
                  "We believe in honest, ethical care. We'll only recommend cataract surgery when it's truly necessary
                  for your vision and quality of life. Your trust is our foundation."
                </p>
                <p className="mt-3 font-semibold text-gray-800">— Dr. Kanchan Lokhande,Ophthalmologist & Eye Surgeon</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Surgery Process */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Your Cataract Surgery Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A step-by-step guide to what you can expect during your cataract surgery experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">1</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Consultation</h3>
              <p className="text-gray-600 leading-relaxed">
                Comprehensive eye examination and discussion of your symptoms and lifestyle needs
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">2</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Pre-Surgery</h3>
              <p className="text-gray-600 leading-relaxed">
                Detailed measurements and IOL selection based on your vision goals
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">3</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Surgery Day</h3>
              <p className="text-gray-600 leading-relaxed">
                15-20 minute outpatient procedure with local anesthesia and immediate recovery
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">4</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Recovery</h3>
              <p className="text-gray-600 leading-relaxed">
                Follow-up visits and eye drop regimen to ensure optimal healing and vision
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">Common questions about cataract surgery</p>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">Is cataract surgery painful?</h3>
              <p className="text-gray-600">
                No, cataract surgery is performed under local anesthesia and is virtually painless. Most patients
                experience only mild discomfort during recovery, which resolves quickly with prescribed eye drops.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">How long does recovery take?</h3>
              <p className="text-gray-600">
                Most patients notice improved vision within 24-48 hours. Complete healing typically takes 4-6 weeks,
                during which you'll have follow-up appointments to monitor your progress.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">Will I need glasses after surgery?</h3>
              <p className="text-gray-600">
                This depends on the type of IOL chosen. Monofocal lenses may require glasses for reading or distance,
                while multifocal lenses can reduce dependence on glasses for most activities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-soft-green/20 rounded-2xl p-8">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Ready to Restore Your Clear Vision?</h3>
            <p className="text-gray-600 mb-6">
              Don't let cataracts limit your life. Schedule a consultation to learn about your treatment options.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Schedule Consultation
              </Link>
              <a href="tel:+917559455546" className="btn-secondary">
                Call: +91 7559455546
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details */}
    </div>
  )
}
