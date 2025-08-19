import Link from "next/link"
import {
  Eye,
  Stethoscope,
  Scissors,
  Shield,
  Users,
  Monitor,
  Droplets,
  Activity,
  Glasses,
  ContactIcon,
} from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: Eye,
      title: "Computerized Vision Examination",
      description: "Advanced digital eye testing with precision autorefractometry and keratometry",
      href: "/services/computerized-vision-examination",
      features: ["Autorefractometry", "Keratometry", "Digital Visual Acuity", "Slit Lamp Examination"],
    },
    {
      icon: Stethoscope,
      title: "General Ophthalmology",
      description: "Comprehensive eye care for all ages including common eye problems and treatments",
      href: "/services/general-ophthalmology",
      features: ["Eye Strain Relief", "Dry Eye Treatment", "Allergy Management", "Glaucoma Screening"],
    },
    {
      icon: Scissors,
      title: "Cataract Surgery",
      description: "Advanced surgical techniques for cataract removal with customized treatment plans",
      href: "/services/cataract-surgery",
      features: ["Advanced Techniques", "Customized Treatment", "Post-Op Care", "Latest Technology"],
    },
    {
      icon: Shield,
      title: "Glaucoma Management",
      description: "Early detection and comprehensive management of glaucoma with modern techniques",
      href: "/services/glaucoma-management",
      features: ["Early Detection", "Risk Assessment", "Treatment Plans", "Regular Monitoring"],
    },
    {
      icon: Users,
      title: "Myopia Clinic",
      description: "Specialized care for nearsightedness management across all age groups",
      href: "/services/myopia-clinic",
      features: ["All Ages Care", "Comprehensive Exams", "Myopia Monitoring", "Prevention Tips"],
    },
    {
      icon: Monitor,
      title: "Computer Vision Syndrome",
      description: "Treatment for digital eye strain and computer-related vision problems",
      href: "/services/computer-vision-syndrome",
      features: ["CVS Understanding", "Symptom Relief", "Prevention Tips", "Personalized Treatment"],
    },
    {
      icon: Droplets,
      title: "Dry Eye Treatment",
      description: "Comprehensive diagnosis and treatment solutions for dry eye disease",
      href: "/services/dry-eye-treatment",
      features: ["Disease Understanding", "Cause Analysis", "Prevention Methods", "Treatment Solutions"],
    },
    {
      icon: Activity,
      title: "Diabetic Eye Checkup",
      description: "Specialized retinal examinations and monitoring for diabetic patients",
      href: "/services/diabetic-eye-checkup",
      features: ["Retinal Evaluation", "Vision Loss Prevention", "Regular Monitoring", "Advanced Tools"],
    },
    {
      icon: Glasses,
      title: "Spectacle Counters",
      description: "Wide range of branded glasses, premium lenses, and eyewear solutions",
      href: "/services/spectacle-counters",
      features: ["Branded Glasses", "Premium Lenses", "Variety of Types", "Expert Fitting"],
    },
    {
      icon: ContactIcon,
      title: "Contact Lens Clinics",
      description: "Complete contact lens services including fitting, types, and ongoing care",
      href: "/services/contact-lens-clinics",
      features: ["Multiple Types", "Professional Fitting", "Ongoing Care", "Expert Guidance"],
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-playfair text-4xl sm:text-5xl font-bold mb-66 text-[rgba(31,41,55,1)]">
              Our Comprehensive Services
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Complete eye care solutions using advanced technology and expert knowledge to help you see better and live
              brighter.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Link key={index} href={service.href} className="group">
                <div className="card group-hover:scale-[1.02] transition-all duration-300 h-full">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-dark-green transition-colors">
                      <service.icon className="w-8 h-8 text-gray-800" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-soft-green rounded-full"></div>
                            <span className="text-sm text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 text-green-600 font-medium group-hover:text-green-700 transition-colors">
                        Learn More →
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Services?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the difference with our comprehensive approach to eye care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="w-10 h-10 text-gray-800" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Advanced Technology</h3>
              <p className="text-gray-600 leading-relaxed">
                State-of-the-art equipment and latest diagnostic tools for precise treatment
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-gray-800" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Expert Care</h3>
              <p className="text-gray-600 leading-relaxed">
                Experienced professionals dedicated to providing personalized treatment plans
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-gray-800" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">Comprehensive Care</h3>
              <p className="text-gray-600 leading-relaxed">
                Complete eye care solutions from diagnosis to treatment and follow-up care
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-soft-green/20 rounded-2xl p-8">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Ready to Experience Better Vision?</h3>
            <p className="text-gray-600 mb-6">
              Schedule your consultation today and discover the right treatment for your needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Book Appointment
              </Link>
              <a href="tel:+917559455546" className="btn-secondary">
                Call: +91 7559455546
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
