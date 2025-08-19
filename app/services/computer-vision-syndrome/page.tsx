import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Eye, AlertTriangle, CheckCircle, Glasses, TrendingUp } from "lucide-react"

export default function ComputerVisionSyndromePage() {
  const symptoms = [
    "Blurred or double vision",
    "Eye strain and fatigue",
    "Headaches, especially after screen time",
    "Dry, burning, or watery eyes",
    "Neck and shoulder pain",
    "Difficulty focusing after long screen use",
  ]

  const causes = [
    "Poor lighting or screen glare",
    "Incorrect viewing distance",
    "Improper posture",
    "Lack of regular breaks",
    "Uncorrected or outdated prescriptions",
  ]

  const services = [
    "Comprehensive digital eye examination",
    "Prescription glasses and screen lens updates",
    "Blue cut / anti-glare lens recommendation",
    "Dry eye check-up and lubrication if needed",
    "Advice on screen posture and lighting",
    "Tips like the 20-20-20 rule",
  ]

  const beneficiaries = [
    {
      title: "Students",
      description: "Maintain focus during online classes and study sessions",
    },
    {
      title: "IT Workers",
      description: "Reduce eye strain during long coding and development hours",
    },
    {
      title: "Teachers",
      description: "Stay comfortable while using digital teaching tools",
    },
    {
      title: "Phone Users",
      description: "Protect eyes from excessive smartphone and tablet use",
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
            <span className="text-gray-900">Computer Vision Syndrome</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-green-600">Computer Vision Syndrome</h1>
              </div>
              <p className="text-xl text-gray-700 mb-8 font-light">Relief for Screen-Tired Eyes
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                In today's digital world, long hours on computers, smartphones, and tablets can strain your eyes and
                lead to Computer Vision Syndrome (CVS) — also called Digital Eye Strain. At OptiHaven Eye Clinic &
                Optics, we offer trusted care and personalized solutions to protect and rejuvenate your vision.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary">
                  Schedule Consultation
                </Link>
                <a href="tel:+917559455546" className="btn-secondary">
                  Call for Relief
                </a>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750603895/casual-adult-male-working-from-home_karmow.jpg"
                alt="Person experiencing digital eye strain while working on computer"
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

      {/* What is Computer Vision Syndrome */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                  What is Computer Vision Syndrome?
                </h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Computer Vision Syndrome is a group of eye and vision problems caused by prolonged screen use. It
                affects millions of people who spend extended periods looking at digital devices, causing discomfort and
                visual disturbances.
              </p>
              <div className="space-y-4">
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-4">Common Symptoms Include:</h3>
                {symptoms.map((symptom, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0 mt-3"></div>
                    <p className="text-gray-700">{symptom}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750603895/portrait-casual-male-tired-work_fo0c52.jpg"
                alt="Digital eye strain symptoms illustration"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Does It Happen */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750603893/SCEC-ErgonomicsDiagram-Proof02-1_a0j3ad.jpg"
                alt="Poor ergonomics and screen setup causing eye strain"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-200 rounded-full opacity-30"></div>
            </div>
            <div>
              <div className="flex items-center mb-6">
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">Why Does It Happen?</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Computer Vision Syndrome occurs due to various factors related to how we use digital devices and our
                work environment. Understanding these causes helps in prevention and treatment.
              </p>
              <div className="space-y-4">
                {causes.map((cause, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                    <p className="text-gray-700">{cause}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-orange-50 rounded-xl border-l-4 border-orange-500">
                <p className="text-orange-800 font-medium">
                  <strong>Good News:</strong> Computer Vision Syndrome is completely preventable and treatable with the
                  right approach and professional guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our CVS Consultation and Treatment */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                Our CVS Consultation and Treatment Includes
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive care designed to address all aspects of digital eye strain and provide lasting relief
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="card text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-gray-700 font-medium">{service}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-soft-green/20 rounded-xl p-8 text-center">
            <h3 className="font-playfair text-xl font-bold text-gray-900 mb-4">The 20-20-20 Rule</h3>
            <p className="text-gray-700 text-lg">
              Every <strong>20 minutes</strong>, look at something <strong>20 feet away</strong> for at least{" "}
              <strong>20 seconds</strong>
            </p>
            <p className="text-gray-600 mt-2">This simple practice can significantly reduce digital eye strain!</p>
          </div>
        </div>
      </section>

      {/* Protect Your Eyes, Boost Your Productivity */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                Protect Your Eyes, Boost Your Productivity
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our Computer Vision Syndrome treatment helps maintain visual comfort and long-term eye health, allowing
              you to work efficiently and comfortably in our digital world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {beneficiaries.map((beneficiary, index) => (
              <div key={index} className="card text-center hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl mb-4">{beneficiary.icon}</div>
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">{beneficiary.title}</h3>
                <p className="text-gray-600 leading-relaxed">{beneficiary.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-gray-800" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-2">Visual Comfort</h3>
              <p className="text-gray-600">
                Reduce eye strain and maintain clear, comfortable vision throughout the day
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-gray-800" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-2">Enhanced Productivity</h3>
              <p className="text-gray-600">Work more efficiently with reduced fatigue and improved focus</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
                <Glasses className="w-8 h-8 text-gray-800" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-2">Long-term Health</h3>
              <p className="text-gray-600">Protect your vision for years of healthy digital device use</p>
            </div>
          </div>
        </div>
      </section>

      {/* When to Visit Us */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">When to Visit Us</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Don't let digital eye strain affect your daily life and productivity. Schedule a consultation if you
                experience any discomfort or eye fatigue after screen time.
              </p>
              <div className="bg-blue rounded-xl p-6 border-l-4 border-blue-500">
                <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3">Schedule Your Visit If You Have:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Regular headaches after computer work</li>
                  <li>• Eye discomfort during or after screen use</li>
                  <li>• Blurred vision when switching between screen and distance</li>
                  <li>• Dry or watery eyes from digital devices</li>
                  <li>• Neck or shoulder pain from poor posture</li>
                </ul>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750590385/medium-shot-woman-getting-her-eyes-checked_2_jo0od6.jpg"
                alt="Professional eye examination for computer vision syndrome"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Prevention Tips */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Prevention Tips for Healthy Screen Use
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Simple practices you can implement today to protect your eyes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card text-center text-center text-center text-center text-center text-center text-left text-center">
              <div className="text-center mb-4"></div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3 text-center text-center text-center">Proper Lighting</h3>
              <p className="text-gray-600 text-lg text-gray-900 mb-3 font-normal text-center">Adjust ambient lighting to reduce glare</p>
            </div>
            <div className="card">
              <div className="text-center mb-4"></div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3 text-center">Correct Distance</h3>
              <p className="text-gray-600 text-center">Keep screens 20-26 inches away from your eyes</p>
            </div>
            <div className="card">
              <div className="text-center mb-4"></div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3 text-center">Good Posture</h3>
              <p className="text-gray-600 text-center">Maintain proper sitting posture with screen at eye level</p>
            </div>
            <div className="card">
              <div className="text-center mb-4"></div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3 text-center">Regular Breaks</h3>
              <p className="text-gray-600 text-center">Follow the 20-20-20 rule and take frequent breaks</p>
            </div>
            <div className="card">
              <div className="text-center mb-4"></div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3 text-center">Blink Often</h3>
              <p className="text-gray-600 text-center">Consciously blink more to keep eyes moist</p>
            </div>
            <div className="card">
              <div className="text-center mb-4"></div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3 text-center">Screen Settings</h3>
              <p className="text-gray-600 text-center">Adjust brightness, contrast, and text size for comfort</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-soft-green/20 rounded-2xl p-8">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">
              Ready to Find Relief from Digital Eye Strain?
            </h3>
            <p className="text-gray-600 mb-6">
              Don't let computer vision syndrome affect your work and daily life. Schedule a consultation today and
              discover personalized solutions for comfortable screen use.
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

      {/* Contact Section */}
    </div>
  )
}
