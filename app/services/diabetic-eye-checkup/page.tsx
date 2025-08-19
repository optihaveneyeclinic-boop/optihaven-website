import Link from "next/link"
import Image from "next/image"
import {
  ArrowLeft,
  Eye,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Shield,
  Activity,
  TestTube,
  Stethoscope,
  Syringe,
  Heart,
  Phone,
} from "lucide-react"

export default function DiabeticEyeCheckupPage() {
  const diabeticEyeRisks = [
    {
      title: "Diabetic Retinopathy",
      description: "Damage to blood vessels in the retina that can lead to vision loss",
      icon: Eye,
    },
    {
      title: "Macular Edema",
      description: "Swelling in the central part of the retina affecting detailed vision",
      icon: AlertTriangle,
    },
    {
      title: "Early-onset Cataracts",
      description: "Clouding of the eye's lens that develops earlier in diabetic patients",
      icon: Shield,
    },
    {
      title: "Glaucoma",
      description: "Increased eye pressure that can damage the optic nerve",
      icon: Activity,
    },
  ]

  const checkupComponents = [
    "Review of diabetic history and blood sugar control",
    "Visual acuity testing for clarity assessment",
    "Intraocular pressure measurement",
    "Slit lamp examination of eye structures",
    "Comprehensive retinal evaluation",
    "Follow-up advice and eye health tracking",
  ]

  const checkupFrequency = [
    {
      type: "Type 1 Diabetes",
      timing: "Eye exam within 5 years of diagnosis",
      frequency: "Then annually or as recommended",
      icon: TestTube,
    },
    {
      type: "Type 2 Diabetes",
      timing: "Eye exam at time of diagnosis",
      frequency: "Then annually or as recommended",
      icon: Stethoscope,
    },
    {
      type: "Pregnant Diabetic Women",
      timing: "More frequent checkups during pregnancy",
      frequency: "As advised by healthcare team",
      icon: Heart,
    },
  ]

  const preventionBenefits = [
    {
      icon: Shield,
      title: "Early Detection",
      description: "Identify diabetic eye complications before symptoms appear",
    },
    {
      icon: Eye,
      title: "Vision Preservation",
      description: "Prevent or slow progression of diabetic eye disease",
    },
    {
      icon: Activity,
      title: "Better Diabetes Management",
      description: "Eye health monitoring supports overall diabetes care",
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
            <span className="text-gray-900">Diabetic Eye Checkup</span>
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
                  <Stethoscope className="w-8 h-8 text-gray-800" />
                </div>
                <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-green-600">Diabetic Eye Checkup</h1>
              </div>
              <p className="text-xl text-gray-700 mb-8 font-light">Protect Your Vision with Timely Care</p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Diabetes can quietly affect your eyes without warning signs. At OptiHaven Eye Clinic & Optics, we offer
                thorough diabetic eye checkups to catch early damage and preserve your vision with gentle and effective
                care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary">
                  Schedule Checkup
                </Link>
                <a href="tel:+917559455546" className="btn-secondary flex items-center justify-center">
                  <Phone className="w-4 h-4 mr-2" />
                  Call for Info
                </a>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750616100/ophthalmologist-doctor-consulting-patient_1_egxd7m.jpg"
                alt="Diabetic eye examination with advanced retinal imaging"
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

      {/* Why is a Diabetic Eye Checkup Important */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Eye className="w-6 h-6 text-gray-800" />
              </div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                Why is a Diabetic Eye Checkup Important?
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              People with diabetes are at significantly higher risk of developing serious eye conditions. These
              complications often develop silently without early symptoms, making regular checkups essential for
              preserving your vision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {diabeticEyeRisks.map((risk, index) => (
              <div key={index} className="card hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0">
                    <risk.icon className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">{risk.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{risk.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-red-50 rounded-xl p-8 border-l-4 border-red-500">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <AlertTriangle className="w-4 h-4 text-gray-800" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900">Silent Progression</h3>
            </div>
            <p className="text-red-800 text-lg">
              <strong>Important:</strong> These conditions may not show early symptoms and can only be detected through
              regular comprehensive eye examinations. Early detection is key to preventing vision loss.
            </p>
          </div>
        </div>
      </section>

      {/* What We Check During Your Visit */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750616094/man-having-eye-sight-check-ophthalmology-clinic_szzgzj.jpg"
                alt="Comprehensive diabetic eye examination process"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-200 rounded-full opacity-30"></div>
            </div>
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                  <TestTube className="w-6 h-6 text-gray-800" />
                </div>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                  What We Check During Your Visit
                </h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Our comprehensive diabetic eye examination uses advanced diagnostic tools to thoroughly evaluate your
                eye health and detect any diabetes-related changes early.
              </p>
              <div className="space-y-4">
                {checkupComponents.map((component, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-3 h-3 text-gray-800" />
                    </div>
                    <p className="text-gray-700">{component}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                <p className="text-blue-800 font-medium">
                  <strong>Advanced Technology:</strong> We use state-of-the-art equipment to capture detailed images of
                  your retina, allowing us to monitor even the smallest changes over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Often Should You Get Checked */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Calendar className="w-6 h-6 text-gray-800" />
              </div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                How Often Should You Get Checked?
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The frequency of diabetic eye checkups depends on your type of diabetes and individual risk factors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {checkupFrequency.map((freq, index) => (
              <div key={index} className="card text-center hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-4">
                  <freq.icon className="w-8 h-8 text-gray-800" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-4">{freq.type}</h3>
                <div className="space-y-3">
                  <div className="bg-soft-green/20 rounded-lg p-3">
                    <p className="text-sm font-semibold text-gray-800 mb-1">Initial Exam:</p>
                    <p className="text-gray-700">{freq.timing}</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-gray-800 mb-1">Follow-up:</p>
                    <p className="text-gray-700">{freq.frequency}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-yellow-50 rounded-xl p-8 text-center border-l-4 border-yellow-500">
            <div className="flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Calendar className="w-4 h-4 text-gray-800" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900">Personalized Schedule</h3>
            </div>
            <p className="text-yellow-800 text-lg">
              Your doctor may recommend more frequent checkups based on your blood sugar control, duration of diabetes,
              and any existing eye complications. We'll work with you to create the right monitoring schedule.
            </p>
          </div>
        </div>
      </section>

      {/* Prevent Future Vision Loss */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                  <Shield className="w-6 h-6 text-gray-800" />
                </div>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                  Prevent Future Vision Loss
                </h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                The combination of good diabetes control and routine eye examinations is your best defense against
                diabetic eye complications. Together, these strategies can prevent or significantly slow the progression
                of vision-threatening conditions.
              </p>
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                      <TestTube className="w-4 h-4 text-gray-800" />
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-gray-900">Blood Sugar Management</h3>
                  </div>
                  <p className="text-gray-700">
                    Maintaining target blood glucose levels reduces the risk of diabetic retinopathy progression by up
                    to 76%.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                      <Stethoscope className="w-4 h-4 text-gray-800" />
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-gray-900">Regular Monitoring</h3>
                  </div>
                  <p className="text-gray-700">
                    Annual eye exams can detect changes before you notice symptoms, allowing for early intervention.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                      <Syringe className="w-4 h-4 text-gray-800" />
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-gray-900">Blood Pressure Control</h3>
                  </div>
                  <p className="text-gray-700">
                    Managing blood pressure and cholesterol further reduces your risk of diabetic eye complications.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750616092/high-angle-woman-checking-glucose-levels_1_dt6o9c.jpg"
                alt="Healthy lifestyle and diabetes management"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits of Regular Checkups */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Benefits of Regular Diabetic Eye Checkups
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Proactive eye care provides multiple benefits for your overall health and quality of life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {preventionBenefits.map((benefit, index) => (
              <div key={index} className="card text-center hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-gray-800" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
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
              Your Diabetic Eye Care Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              What to expect during your diabetic eye checkup at OptiHaven
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">1</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Medical History Review</h3>
              <p className="text-gray-600 leading-relaxed">
                Discussion of your diabetes management, blood sugar control, and any vision concerns
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">2</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Comprehensive Examination</h3>
              <p className="text-gray-600 leading-relaxed">
                Detailed eye examination including retinal imaging and pressure measurement
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">3</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Results Discussion</h3>
              <p className="text-gray-600 leading-relaxed">
                Clear explanation of findings and any recommendations for treatment or monitoring
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">4</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Follow-up Planning</h3>
              <p className="text-gray-600 leading-relaxed">
                Scheduling of future checkups and coordination with your diabetes care team
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Warning Signs */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                  <AlertTriangle className="w-6 h-6 text-gray-800" />
                </div>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                  When to Seek Immediate Care
                </h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                While regular checkups are essential, certain symptoms require immediate attention. Contact us right
                away if you experience any of these warning signs:
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <AlertTriangle className="w-3 h-3 text-gray-800" />
                  </div>
                  <p className="text-gray-700">Sudden vision loss or significant vision changes</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <AlertTriangle className="w-3 h-3 text-gray-800" />
                  </div>
                  <p className="text-gray-700">Flashing lights or new floaters in your vision</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <AlertTriangle className="w-3 h-3 text-gray-800" />
                  </div>
                  <p className="text-gray-700">Dark spots or shadows in your central vision</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <AlertTriangle className="w-3 h-3 text-gray-800" />
                  </div>
                  <p className="text-gray-700">Severe eye pain or pressure</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <AlertTriangle className="w-3 h-3 text-gray-800" />
                  </div>
                  <p className="text-gray-700">Curtain-like shadow across your field of vision</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750605403/doctor-testing-patient-eyesight_3_1_ssfjtp.jpg"
                alt="Emergency eye care consultation"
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
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">
              Protect Your Vision with Regular Diabetic Eye Checkups
            </h3>
            <p className="text-gray-600 mb-6">
              Don't wait for symptoms to appear. Schedule your comprehensive diabetic eye examination today and take
              control of your eye health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Schedule Checkup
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
