import Link from "next/link"
import Image from "next/image"
import {
  ArrowLeft,
  Eye,
  Baby,
  Laptop,
  Users,
  CheckCircle,
  AlertCircle,
  Shield,
  TrendingUp,
  Heart,
  Glasses,
} from "lucide-react"

export default function MyopiaClinicPage() {
  const ageGroups = [
    {
      icon: Baby,
      title: "Children & Teens",
      description: "Early detection, customized treatment, and progress monitoring",
    },
    {
      icon: Laptop,
      title: "Adults",
      description: "Power correction for daily tasks, screens, and lifestyle",
    },
    {
      icon: Users,
      title: "Seniors",
      description: "Ongoing care for age-related myopia progression",
    },
  ]

  const services = [
    "Complete Eye Power Checkup",
    "Prescription Glasses for All Ages",
    "Eye Pressure Screening",
    "Lifestyle Guidance for Eye Health",
    "Monitoring Myopia Progression in Children",
  ]

  const visitReasons = [
    "Blurry vision while looking at distance",
    "Child squinting while reading the board",
    "Headaches after screen time",
    "Frequent changes in spectacle power",
    "Family history of myopia",
  ]

  const managementBenefits = [
    {
      icon: Shield,
      title: "Prevents high myopia and complications",
      description: "Early intervention helps prevent severe myopia and associated eye health risks",
    },
    {
      icon: TrendingUp,
      title: "Supports academic and professional performance",
      description: "Clear vision enhances learning, work productivity, and daily activities",
    },
    {
      icon: Heart,
      title: "Promotes eye comfort and long-term health",
      description: "Proper management reduces eye strain and maintains overall eye wellness",
    },
    {
      icon: Eye,
      title: "Encourages healthy screen habits",
      description: "Guidance on digital device use and protective measures for modern lifestyles",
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
            <span className="text-gray-900">Myopia Clinic</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-green-600">Myopia Clinic</h1>
              </div>
              <p className="text-xl text-gray-700 mb-8 font-light">Clear Vision for Every Age</p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                At OptiHaven Eye Clinic & Optics, we provide comprehensive myopia care for patients of all ages. From
                early childhood detection to adult management, our personalized approach ensures clear, comfortable
                vision throughout your life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary">
                  Schedule Eye Exam
                </Link>
                <a href="tel:+917559455546" className="btn-secondary">
                  Call for Info
                </a>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750600882/different-types-of-low-vision-you-should-know_hfrfn8.webp"
                alt="Family Eye Care - Myopia Treatment at OptiHaven"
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

      {/* What Is Myopia */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">What Is Myopia?</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Myopia, or nearsightedness, is a common vision condition where nearby objects appear clear, but distant
                objects appear blurry. It often begins in childhood and may worsen over time, especially during growth
                years. With regular checkups and proper care, it can be managed effectively.
              </p>
              <div className="bg-soft-green/20 rounded-xl p-6 border-l-4 border-green-600">
                <div className="flex items-center mb-3">
                  <Glasses className="w-6 h-6 text-green-600 mr-3" />
                  <h3 className="font-playfair text-lg font-bold text-gray-900">Growing Concern</h3>
                </div>
                <p className="text-gray-700">
                  Myopia is becoming increasingly common worldwide, especially among children and young adults. Early
                  detection and proper management are key to maintaining healthy vision throughout life.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750601696/Myopic-Vision-1.png_yxvsfm.webp"
                alt="Myopia Vision Comparison - Clear vs Blurry"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Myopia Care for All Ages */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Myopia Care for All Ages
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tailored myopia management solutions designed for every stage of life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ageGroups.map((group, index) => (
              <div key={index} className="card hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mb-6">
                    <group.icon className="w-8 h-8 text-gray-800" />
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-gray-900 mb-4">{group.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{group.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services We Offer */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Services We Offer</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive myopia care services to meet all your vision needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="card text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-playfair text-lg font-bold text-gray-900 mb-2">{service}</h3>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-green-50 rounded-xl p-6 max-w-3xl mx-auto">
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Comprehensive Care Approach</h3>
              <p className="text-gray-700">
                Our myopia clinic combines advanced diagnostic technology with personalized treatment plans to ensure
                optimal vision correction and eye health for every patient.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* When Should You Visit Us */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750616974/doctor-preparing-ophthalmologist-s-office_1_m6yjqo.jpg"
                alt="Child having eye examination"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-200 rounded-full opacity-30"></div>
            </div>
            <div>
              <div className="flex items-center mb-6">
                
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                  When Should You Visit Us?
                </h2>
              </div>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Recognizing the signs of myopia early can make a significant difference in treatment outcomes. Schedule
                an appointment if you notice any of these symptoms:
              </p>
              <div className="space-y-4">
                {visitReasons.map((reason, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0 mt-3"></div>
                    <p className="text-gray-700 text-lg">{reason}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-orange-50 rounded-xl border-l-4 border-orange-500">
                <p className="text-orange-800 font-medium">
                  <strong>Early Detection Matters:</strong> The sooner myopia is detected and managed, the better we can
                  control its progression and maintain clear, comfortable vision.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Myopia Management Matters */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Myopia Management Matters
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Proper myopia management goes beyond just correcting vision – it's about protecting your long-term eye
              health and quality of life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {managementBenefits.map((benefit, index) => (
              <div key={index} className="card hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-soft-green rounded-full flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Journey */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Your Myopia Care Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              What to expect during your myopia management at OptiHaven
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">1</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Comprehensive Assessment</h3>
              <p className="text-gray-600 leading-relaxed">
                Detailed eye examination to determine the extent of myopia and overall eye health
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">2</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Personalized Plan</h3>
              <p className="text-gray-600 leading-relaxed">
                Custom treatment plan based on age, lifestyle, and myopia progression patterns
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">3</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Treatment Implementation</h3>
              <p className="text-gray-600 leading-relaxed">
                Begin treatment with prescribed glasses, lifestyle guidance, and monitoring schedule
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">4</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Ongoing Monitoring</h3>
              <p className="text-gray-600 leading-relaxed">
                Regular follow-ups to track progress and adjust treatment as needed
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
            <p className="text-lg text-gray-600">Common questions about myopia and its management</p>
          </div>

          <div className="space-y-6">
            <div className="bg-soft-green/10 rounded-xl p-6 shadow-md">
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">
                At what age should children have their first eye exam?
              </h3>
              <p className="text-gray-600">
                Children should have their first comprehensive eye exam by age 3, or earlier if there are concerns about
                vision development. Regular exams help detect myopia and other vision problems early.
              </p>
            </div>
            <div className="bg-soft-green/10 rounded-xl p-6 shadow-md">
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">Can myopia progression be stopped?</h3>
              <p className="text-gray-600">
                While myopia cannot be completely stopped, its progression can be significantly slowed with proper
                management techniques, including specialized glasses, lifestyle modifications, and regular monitoring.
              </p>
            </div>
            <div className="bg-soft-green/10 rounded-xl p-6 shadow-md">
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">
                How does screen time affect myopia?
              </h3>
              <p className="text-gray-600">
                Excessive screen time and reduced outdoor activities are associated with increased myopia risk. We
                provide guidance on healthy screen habits and recommend regular breaks to protect your vision.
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
              Start Your Clear Vision Journey Today
            </h3>
            <p className="text-gray-600 mb-6">
              Don't let myopia limit your potential. Schedule a comprehensive eye exam and discover personalized
              solutions for better vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Schedule Eye Exam
              </Link>
              <a href="tel:+917559455546" className="btn-secondary">
                Call: +91 7559455546
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us */}
    </div>
  )
}
