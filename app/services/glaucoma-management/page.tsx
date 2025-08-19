import Link from "next/link"
import Image from "next/image"
import {
  ArrowLeft,
  Eye,
  AlertTriangle,
  Users,
  Stethoscope,
  Pill,
  Calendar,
  BookOpen,
  CheckCircle,
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
} from "lucide-react"

export default function GlaucomaManagementPage() {
  const dangerFactors = [
    "Progresses silently without early symptoms",
    "Causes irreversible vision loss",
    "Often detected only in late stages",
    "A leading cause of preventable blindness",
  ]

  const riskFactors = [
    "Age above 40",
    "Family history of glaucoma",
    "Diabetes or high blood pressure",
    "Long-term use of steroid medications",
    "High eye power (especially minus powers)",
    "Previous eye injuries",
  ]

  const services = [
    "Intraocular Pressure Measurement",
    "Slit-Lamp Examination",
    "Optic Nerve Head Evaluation",
    "Visual Checkup",
    "Personalized monitoring and follow-up plans",
  ]

  const managementApproaches = [
    {
      icon: Pill,
      title: "Medication Guidance",
      description:
        "We provide prescribed eye drops and help patients manage them effectively to keep eye pressure under control.",
    },
    {
      icon: Calendar,
      title: "Regular Monitoring",
      description: "Ongoing assessments and follow-ups to track optic nerve health and vision stability.",
    },
    {
      icon: BookOpen,
      title: "Patient Awareness",
      description: "Clear explanations to help you understand your eye condition and maintain long-term vision care.",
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
            <span className="text-gray-900">Glaucoma Management</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                
                <h1 className="font-playfair text-4xl sm:text-5xl font-bold mb-6 text-green-600">
                Glaucoma Management
              </h1>
              </div>
              <p className="text-xl text-gray-700 mb-8 font-light">Early Detection. Lifelong Vision Protection.</p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Protect your vision with comprehensive glaucoma care at OptiHaven Eye Clinic & Optics. Our advanced
                diagnostic tools and personalized treatment plans help preserve your sight for years to come.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary">
                  Schedule Screening
                </Link>
                <a href="tel:+917559455546" className="btn-secondary">
                  Call for Info
                </a>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750599968/Glaucoma-Tests_jsfc8l.jpg"
                alt="Glaucoma Eye Examination at OptiHaven"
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

      {/* What Is Glaucoma */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">What Is Glaucoma?</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Glaucoma is a group of eye diseases that damage the optic nerve, often due to increased intraocular
                pressure. It progresses silently, so early detection through regular eye exams is critical.
              </p>
              <div className="bg-soft-green/20 rounded-xl p-6 border-l-4 border-green-600">
                <div className="flex items-center mb-3">
                  <Eye className="w-6 h-6 text-green-600 mr-3" />
                  <h3 className="font-playfair text-lg font-bold text-gray-900">The Silent Thief of Sight</h3>
                </div>
                <p className="text-gray-700">
                  Glaucoma is often called the "silent thief of sight" because it typically has no symptoms until
                  significant vision loss has occurred. Regular eye exams are your best defense.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750599966/optic_nerve_glaucoma_mft7wg.webp"
                alt="Optic Nerve Diagram - Glaucoma"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Is It Dangerous */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750599967/glaucoma_zmajvx.jpg"
                alt="Vision Loss Progression - Glaucoma"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-red-200 rounded-full opacity-30"></div>
            </div>
            <div>
              <div className="flex items-center mb-6">
                
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">Why Is It Dangerous?</h2>
              </div>
              <div className="space-y-4">
                {dangerFactors.map((factor, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0 mt-3"></div>
                    <p className="text-gray-700 text-lg">{factor}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-red-50 rounded-xl border-l-4 border-red-500">
                <p className="text-red-800 font-medium">
                  <strong>Critical Fact:</strong> Vision loss from glaucoma cannot be reversed, but early detection and
                  treatment can prevent further damage and preserve your remaining vision.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Is at Risk */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <Users className="w-8 h-8 text-orange-500 mr-3" />
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">Who Is at Risk?</h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Understanding your risk factors helps determine how often you should be screened for glaucoma
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {riskFactors.map((factor, index) => (
              <div key={index} className="card text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-orange-600 font-bold text-lg">{index + 1}</span>
                </div>
                <p className="text-gray-700 font-medium">{factor}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-orange-50 rounded-xl p-6 max-w-3xl mx-auto">
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Do You Have Risk Factors?</h3>
              <p className="text-gray-700 mb-4">
                If you have one or more risk factors, it's important to have regular comprehensive eye exams to detect
                glaucoma early.
              </p>
              <Link href="/contact" className="btn-primary inline-block">
                Schedule Your Screening
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <Stethoscope className="w-8 h-8 text-green-600 mr-3" />
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">What We Offer at OptiHaven</h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive glaucoma screening and management services using advanced diagnostic technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card text-center hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management Approach */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Glaucoma Management Approach
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive care designed to preserve your vision and maintain your quality of life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {managementApproaches.map((approach, index) => (
              <div key={index} className="card hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mb-6">
                    <approach.icon className="w-8 h-8 text-gray-800" />
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-gray-900 mb-4">{approach.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{approach.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Timeline */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Your Glaucoma Care Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              What to expect during your glaucoma management at OptiHaven
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">1</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Initial Screening</h3>
              <p className="text-gray-600 leading-relaxed">
                Comprehensive eye examination including pressure measurement and optic nerve evaluation
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">2</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Diagnosis & Planning</h3>
              <p className="text-gray-600 leading-relaxed">
                If glaucoma is detected, we develop a personalized treatment plan based on your specific condition
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">3</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Treatment Start</h3>
              <p className="text-gray-600 leading-relaxed">
                Begin treatment with prescribed medications and detailed instructions for proper use
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">4</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Ongoing Monitoring</h3>
              <p className="text-gray-600 leading-relaxed">
                Regular follow-up visits to monitor progress and adjust treatment as needed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">Common questions about glaucoma management</p>
          </div>

          <div className="space-y-6">
            <div className="bg-soft-green/10 rounded-xl p-6 shadow-md">
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">
                How often should I be screened for glaucoma?
              </h3>
              <p className="text-gray-600">
                Adults over 40 should have comprehensive eye exams every 1-2 years. Those with risk factors may need
                more frequent screening. Your doctor will recommend the appropriate schedule based on your individual
                risk profile.
              </p>
            </div>
            <div className="bg-soft-green/10 rounded-xl p-6 shadow-md">
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">Can glaucoma be cured or reversed?</h3>
              <p className="text-gray-600">
                Currently, there is no cure for glaucoma, and vision loss cannot be reversed. However, with early
                detection and proper treatment, further vision loss can be prevented or significantly slowed.
              </p>
            </div>
            <div className="bg-soft-green/10 rounded-xl p-6 shadow-md">
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">
                What are the side effects of glaucoma medications?
              </h3>
              <p className="text-gray-600">
                Most glaucoma eye drops are well-tolerated, but some patients may experience mild irritation, redness,
                or changes in eye color. We'll monitor you closely and adjust medications if needed to minimize side
                effects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">
              Protect Your Vision with Early Detection
            </h3>
            <p className="text-gray-600 mb-6">
              Don't wait for symptoms. Schedule your comprehensive glaucoma screening today and take control of your eye
              health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Schedule Screening
              </Link>
              <a href="tel:+917559455546" className="btn-secondary">
                Call: +91 7559455546
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      
    </div>
  )
}
