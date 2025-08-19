import Link from "next/link"
import Image from "next/image"
import {
  ArrowLeft,
  Eye,
  AlertTriangle,
  CheckCircle,
  Droplets,
  Leaf,
  Monitor,
  User,
  Pill,
  Wind,
  Stethoscope,
  Factory,
  HelpCircle,
  Calendar,
  Droplet,
  Glasses,
  Shield,
  Clock,
  Phone,
} from "lucide-react"

export default function DryEyeTreatmentPage() {
  const symptoms = [
    "Burning, stinging, scratchy sensation",
    "Red or watery eyes",
    "Blurred vision that improves with blinking",
    "Foreign body sensation",
    "Light sensitivity",
    "Contact lens discomfort",
  ]

  const causes = [
    {
      title: "Prolonged screen time (reduced blinking)",
      icon: Monitor,
    },
    {
      title: "Aging and hormonal changes",
      icon: User,
    },
    {
      title: "Medications like antihistamines",
      icon: Pill,
    },
    {
      title: "Exposure to A/C or heaters",
      icon: Wind,
    },
    {
      title: "Autoimmune conditions",
      icon: Stethoscope,
    },
    {
      title: "Environmental pollution",
      icon: Factory,
    },
  ]

  const treatments = [
    "Detailed tear film evaluation",
    "Prescribing artificial tear drops or lubricating gels",
    "Advice on blinking habits and screen posture",
    "Lifestyle modifications and hydration",
    "Lid hygiene techniques",
    "Environment-based tips to reduce dryness",
  ]

  const benefits = [
    {
      icon: Leaf,
      title: "Natural Approach",
      description: "Non-invasive treatments that work with your body's natural healing processes",
    },
    {
      icon: Eye,
      title: "Personalized Care",
      description: "Customized treatment plans based on your specific dry eye type and severity",
    },
    {
      icon: CheckCircle,
      title: "Long-term Relief",
      description: "Sustainable solutions that address root causes, not just symptoms",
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
            <span className="text-gray-900">Dry Eye Treatment</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-green-600">Dry Eye Treatment</h1>
              </div>
              <p className="text-xl text-gray-700 mb-8 font-light">Refresh Your Vision at OptiHaven</p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Do your eyes feel dry, irritated, or constantly tired? You may be experiencing Dry Eye Syndrome – a
                common condition in today's screen-heavy lifestyle. At OptiHaven Eye Clinic & Optics, we provide gentle,
                effective, and personalized care to bring lasting relief to your eyes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary">
                  Schedule Consultation
                </Link>
                <a href="tel:+917559455546" className="btn-secondary flex items-center justify-center">
                  <Phone className="w-4 h-4 mr-2" />
                  Call for Relief
                </a>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750605931/close-up-female-pours-drops-red-eye-has-conjuctivitis-glaucoma-bad-eyesight-pain-eyes-pain-treatment-concept-woman-cures-red-blood-eye_sswcgr.jpg"
                alt="Person applying eye drops for dry eye relief"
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

      {/* What is Dry Eye Disease */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                  <HelpCircle className="w-6 h-6 text-gray-800" />
                </div>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">What is Dry Eye Disease?</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Dry Eye Disease is a condition where your eyes don't produce enough tears or the tears evaporate too
                quickly. This disrupts the delicate tear film that keeps your eyes moist, comfortable, and healthy.
              </p>
              <div className="bg-soft-green/20 rounded-xl p-6 border-l-4 border-blue-500">
                <div className="flex items-center mb-3">
                  <div className="w-8 h-8 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                    <Droplets className="w-4 h-4 text-gray-800" />
                  </div>
                  <h3 className="font-playfair text-lg font-bold text-gray-900">The Importance of Tear Film</h3>
                </div>
                <p className="text-gray-700">
                  Your tear film is essential for maintaining healthy and comfortable vision. It provides lubrication,
                  nutrients, and protection against infections while ensuring clear, stable vision throughout the day.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750604762/TearFilm-Before-and-After_oeqnrn.webp"
                alt="Healthy vs dry eye tear film comparison"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Symptoms You Shouldn't Ignore */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750786811/Understanding-Dry-Eye_-Symptoms-Causes-and-Treatment-min_rc5lsy.png"
                alt="Person experiencing dry eye symptoms"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-red-200 rounded-full opacity-30"></div>
            </div>
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                  <AlertTriangle className="w-6 h-6 text-gray-800" />
                </div>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                  Symptoms You Shouldn't Ignore
                </h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Dry eye symptoms can significantly impact your daily comfort and quality of life. Recognizing these
                signs early allows for more effective treatment and faster relief.
              </p>
              <div className="space-y-4">
                {symptoms.map((symptom, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <AlertTriangle className="w-3 h-3 text-gray-800" />
                    </div>
                    <p className="text-gray-700">{symptom}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-red-50 rounded-xl border-l-4 border-red-500">
                <p className="text-red-800 font-medium">
                  <strong>Don't Suffer in Silence:</strong> These symptoms are not something you have to live with.
                  Effective treatments are available to restore your eye comfort.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Causes of Dry Eye */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Eye className="w-6 h-6 text-gray-800" />
              </div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">Common Causes of Dry Eye</h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Understanding what causes dry eye helps us develop the most effective treatment plan for your specific
              situation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {causes.map((cause, index) => (
              <div key={index} className="card text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-4">
                  <cause.icon className="w-8 h-8 text-gray-800" />
                </div>
                <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3">{cause.title}</h3>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 rounded-xl p-8 text-center">
            <h3 className="font-playfair text-xl font-bold text-gray-900 mb-4">Multiple Factors Often Combine</h3>
            <p className="text-gray-700 text-lg">
              Dry eye is often caused by a combination of factors. Our comprehensive evaluation helps identify all
              contributing causes for the most effective treatment approach.
            </p>
          </div>
        </div>
      </section>

      {/* Our Dry Eye Treatment Approach */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                <Stethoscope className="w-6 h-6 text-gray-800" />
              </div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                Our Dry Eye Treatment Approach
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive, gentle, and effective treatments designed to address the root causes of your dry eye
              symptoms
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {treatments.map((treatment, index) => (
              <div key={index} className="card text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-gray-800" />
                </div>
                <p className="text-gray-700 font-medium">{treatment}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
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

      {/* Natural & Personalized Care */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                  <Leaf className="w-6 h-6 text-gray-800" />
                </div>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
                  Natural & Personalized Care
                </h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Our dry eye treatment philosophy centers on gentle, non-invasive approaches that work harmoniously with
                your body's natural healing processes. Every treatment plan is carefully tailored to your specific needs
                and lifestyle.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-3 h-3 text-gray-800" />
                  </div>
                  <p className="text-gray-700">Safe, non-invasive treatment options</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-3 h-3 text-gray-800" />
                  </div>
                  <p className="text-gray-700">Customized to your specific dry eye type</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-3 h-3 text-gray-800" />
                  </div>
                  <p className="text-gray-700">Focus on long-term comfort and eye health</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-3 h-3 text-gray-800" />
                  </div>
                  <p className="text-gray-700">Lifestyle modifications for lasting results</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750605569/doctor-testing-patient-eyesight_2_1_wnvc7m.jpg"
                alt="Natural dry eye treatment consultation"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Journey */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Your Dry Eye Treatment Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              What to expect during your dry eye treatment at OptiHaven
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">1</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Comprehensive Evaluation</h3>
              <p className="text-gray-600 leading-relaxed">
                Detailed assessment of your tear film quality, quantity, and underlying causes
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">2</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Personalized Plan</h3>
              <p className="text-gray-600 leading-relaxed">
                Custom treatment strategy based on your specific dry eye type and lifestyle
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">3</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Treatment Implementation</h3>
              <p className="text-gray-600 leading-relaxed">
                Begin gentle treatments with clear instructions and lifestyle guidance
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-gray-800">4</span>
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Ongoing Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Regular follow-ups to monitor progress and adjust treatment as needed
              </p>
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
                <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mr-3">
                  <Calendar className="w-6 h-6 text-gray-800" />
                </div>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">When to Visit Us</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Don't let dry eye symptoms affect your daily comfort and productivity. Schedule a consultation if you
                experience persistent discomfort, especially during screen time or in dry environments.
              </p>
              <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-500">
                <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3">Book Your Consultation If You:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <div className="w-4 h-4 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-2 h-2 text-gray-800" />
                    </div>
                    <span>Experience eye discomfort for more than a few days</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-4 h-4 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-2 h-2 text-gray-800" />
                    </div>
                    <span>Have difficulty wearing contact lenses</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-4 h-4 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-2 h-2 text-gray-800" />
                    </div>
                    <span>Notice symptoms worsening with screen use</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-4 h-4 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-2 h-2 text-gray-800" />
                    </div>
                    <span>Feel eye fatigue affecting your work or daily activities</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-4 h-4 bg-[#d3e4cd] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-2 h-2 text-gray-800" />
                    </div>
                    <span>Have tried over-the-counter drops without lasting relief</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dn4ioif1h/image/upload/v1750595834/doctor-testing-patient-eyesight_1_seab0f.jpg"
                alt="Professional dry eye examination"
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
              Daily Tips for Dry Eye Prevention
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Simple practices you can implement today to keep your eyes comfortable and healthy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-4">
                <Droplet className="w-6 h-6 text-gray-800" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3">Stay Hydrated</h3>
              <p className="text-gray-600">
                Drink plenty of water throughout the day to support natural tear production
              </p>
            </div>
            <div className="card">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-6 h-6 text-gray-800" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3">Blink Consciously</h3>
              <p className="text-gray-600">
                Make an effort to blink fully and frequently, especially during screen time
              </p>
            </div>
            <div className="card">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-4">
                <Wind className="w-6 h-6 text-gray-800" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3">Humidify Your Environment</h3>
              <p className="text-gray-600">Use a humidifier to add moisture to dry indoor air</p>
            </div>
            <div className="card">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-4">
                <Glasses className="w-6 h-6 text-gray-800" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3">Protect from Wind</h3>
              <p className="text-gray-600">Wear wraparound sunglasses outdoors to shield eyes from wind and dust</p>
            </div>
            <div className="card">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-gray-800" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3">Practice Lid Hygiene</h3>
              <p className="text-gray-600">Gently clean your eyelids daily to prevent blockages in oil glands</p>
            </div>
            <div className="card">
              <div className="w-12 h-12 bg-[#d3e4cd] rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-gray-800" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-gray-900 mb-3">Take Screen Breaks</h3>
              <p className="text-gray-600">Follow the 20-20-20 rule to give your eyes regular rest</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-soft-green/20 rounded-2xl p-8">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Ready to Find Relief from Dry Eyes?</h3>
            <p className="text-gray-600 mb-6">
              Don't let dry eye symptoms limit your comfort and productivity. Schedule a consultation today and discover
              gentle, effective solutions for lasting relief.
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
