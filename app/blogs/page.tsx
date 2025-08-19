import Link from "next/link"
import Image from "next/image"
import { Calendar, User, ArrowRight, Eye, Smartphone, Users, Stethoscope } from "lucide-react"

export default function BlogsPage() {
  const blogs = [
    {
      id: 1,
      slug: "how-to-avoid-eye-strain",
      title: "How to Avoid Eye Strain from Mobile and Laptops",
      shortDescription:
        "Learn how to protect your eyes from digital screens with simple tips from OptiHaven Eye Clinic.",
      image: "https://res.cloudinary.com/dn4ioif1h/image/upload/v1750789660/modern-technology-job-people-concept-portrait-tired-young-female-employee-with-hair-bun-taking-off-eyeglasses-massaging-her-nose-bridge-feeling-stressed-because-lot-work_bakfuk.jpg",
      author: "Dr. Kanchan Lokhande",
      date: "2024-01-15",
      category: "Digital Eye Health",
      icon: Smartphone,
      readTime: "5 min read",
    },
    {
      id: 2,
      slug: "dry-eyes-vs-allergies",
      title: "Dry Eyes vs Eye Allergies: What's the Difference?",
      shortDescription:
        "Understand the key differences between dry eye syndrome and eye allergies for better treatment.",
      image: "https://res.cloudinary.com/dn4ioif1h/image/upload/v1750790121/shutterstock_2224928481_bidu0p.jpg",
      author: "Dr. Kanchan Lokhande",
      date: "2024-01-10",
      category: "Eye Conditions",
      icon: Eye,
      readTime: "7 min read",
    },
    {
      id: 3,
      slug: "cataract-surgery-guide",
      title: "When Should You Get Cataract Surgery? — A Guide by OptiHaven Eye Clinic",
      shortDescription:
        "Understand when it's the right time to get cataract surgery and how OptiHaven Eye Clinic can help restore your vision.",
      image: "https://res.cloudinary.com/dn4ioif1h/image/upload/v1750790607/Picture1-min_q02bnv.jpg",
      author: "Dr. Kanchan Lokhande",
      date: "2024-01-05",
      category: "Cataract Care",
      icon: Stethoscope,
      readTime: "6 min read",
    },
    {
      id: 4,
      slug: "child-myopia-understanding",
      title: "Understanding Your Child's Myopia",
      shortDescription:
        "Myopia is growing fast among kids. Learn how to identify, manage, and control nearsightedness in children.",
      image: "https://res.cloudinary.com/dn4ioif1h/image/upload/v1750790338/side-view-patients-ophthalmologist-s-office_1_hfa7ak.jpg",
      author: "Dr. Kanchan Lokhande",
      date: "2024-01-01",
      category: "Pediatric Eye Care",
      icon: Users,
      readTime: "8 min read",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-soft-green/20 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              OptiHaven Eye Health Blog
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Stay informed about eye health with expert articles, tips, and insights from OptiHaven Eye Clinic &
              Optics. Learn how to maintain healthy vision and understand various eye conditions.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Blog */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">Featured Article</h2>
            <p className="text-lg text-gray-600">Our most popular and helpful content</p>
          </div>

          <div className="card max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="relative">
                <Image
                  src={blogs[0].image || "https://res.cloudinary.com/dn4ioif1h/image/upload/v1750789660/modern-technology-job-people-concept-portrait-tired-young-female-employee-with-hair-bun-taking-off-eyeglasses-massaging-her-nose-bridge-feeling-stressed-because-lot-work_bakfuk.jpg"}
                  alt={blogs[0].title}
                  width={500}
                  height={300}
                  className="rounded-xl shadow-lg w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-soft-green text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </span>
                </div>
              </div>
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-10 h-10 bg-soft-green rounded-full flex items-center justify-center">
                    {(() => {
                      const IconComponent = blogs[0].icon
                      return IconComponent ? <IconComponent className="w-5 h-5 text-gray-800" /> : null
                    })()}
                  </div>
                  <span className="text-sm text-gray-500">{blogs[0].category}</span>
                </div>
                <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">{blogs[0].title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{blogs[0].shortDescription}</p>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{blogs[0].author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(blogs[0].date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{blogs[0].readTime}</span>
                </div>
                <Link href={`/blogs/${blogs[0].slug}`} className="btn-primary inline-flex items-center space-x-2">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Blogs Grid */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">Latest Articles</h2>
            <p className="text-lg text-gray-600">Expert insights and practical tips for better eye health</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {blogs.map((blog) => (
              <div key={blog.id} className="card group hover:scale-[1.02] transition-all duration-300 h-full">
                <div className="relative mb-6">
                  <Image
                    src={blog.image || "/placeholder.svg"}
                    alt={blog.title}
                    width={400}
                    height={250}
                    className="rounded-xl w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="w-8 h-8 bg-soft-green rounded-full flex items-center justify-center">
                      {(() => {
                        const IconComponent = blog.icon
                        return IconComponent ? <IconComponent className="w-4 h-4 text-gray-800" /> : null
                      })()}
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <span className="text-sm text-gray-500 mb-2 block">{blog.category}</span>
                  <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{blog.shortDescription}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(blog.date).toLocaleDateString()}</span>
                    </div>
                    <span>{blog.readTime}</span>
                  </div>
                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="btn-primary inline-flex items-center space-x-2 w-full justify-center"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-soft-green/20 rounded-2xl p-8">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Stay Updated with Eye Health Tips</h3>
            <p className="text-gray-600 mb-6">
              Subscribe to our newsletter for the latest articles, tips, and eye health insights delivered to your
              inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-soft-green focus:border-transparent"
              />
              <button className="btn-primary whitespace-nowrap">Subscribe</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-soft-green/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">
              Have Questions About Your Eye Health?
            </h3>
            <p className="text-gray-600 mb-6">
              Our expert team at OptiHaven Eye Clinic is here to help. Schedule a consultation to discuss your concerns
              and get personalized advice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Book Consultation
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
