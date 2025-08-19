import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle, ExternalLink } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-soft-green text-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-12 bg-[rgba(211,228,205,1)]">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* Clinic Info */}
          <div className="space-y-4">
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">OptiHaven</h3>
              <p className="text-sm text-gray-700 font-medium">Eye Clinic & Optics</p>
            </div>

            <div className="flex items-start space-x-3">
              <MapPin className="w-4 h-4 text-gray-700 mt-1 flex-shrink-0" />
              <div className="text-sm text-gray-700 leading-relaxed">
                <p>1st Floor, Shop No A-103,</p>
                <p>Adiamville Society, Gaikwad Nagar,</p>
                <p>Punawale, Mulshi 411033</p>
              </div>
            </div>

            <a
              href="https://www.google.com/maps?q=OptiHeaven+Eye+Clinic,+Adiamville+Society,+Punawale"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-sm text-gray-700 hover:text-gray-900 transition-colors mt-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>View Location</span>
            </a>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Contact & Hours</h4>

            <div className="flex items-center space-x-3">
              <Clock className="w-4 h-4 text-gray-700" />
              <div className="text-sm text-gray-700">
                <p>10 AM – 1 PM & 6 PM – 9 PM</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-gray-700" />
              <a href="tel:+917559455546" className="text-sm text-gray-700 hover:text-gray-900 transition-colors">
                +91 75594 55546
              </a>
            </div>

            <div className="flex items-center space-x-3">
              <MessageCircle className="w-4 h-4 text-gray-700" />
              <a
                href="https://wa.me/917559455546"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
              >
                WhatsApp
              </a>
            </div>

            <div className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-gray-700" />
              <a
                href="mailto:drkanchan@optihaven.in"
                className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
              >
                drkanchan@optihaven.in
              </a>
            </div>
          </div>

          {/* Social & Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Connect With Us</h4>

            <div className="flex items-center space-x-3">
              <Instagram className="w-4 h-4 text-gray-700" />
              <a
                href="https://www.instagram.com/optihaven_eye_clinic"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
              >
                @optihaven_eye_clinic
              </a>
            </div>

            <div className="mt-6 space-y-2">
              <Link href="/services" className="block text-sm text-gray-700 hover:text-gray-900 transition-colors">
                Our Services
              </Link>
              <Link href="/contact" className="block text-sm text-gray-700 hover:text-gray-900 transition-colors">
                Book Appointment
              </Link>
              <Link href="/about" className="block text-sm text-gray-700 hover:text-gray-900 transition-colors">
                About Us
              </Link>
              <Link href="/gallery" className="block text-sm text-gray-700 hover:text-gray-900 transition-colors">
                Gallery
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-gray-600/20 pt-6">
          <div className="text-center">
            <p className="text-sm text-gray-700">© 2025 OptiHaven Eye Clinic. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
