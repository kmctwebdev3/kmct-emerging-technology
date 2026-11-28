import { FiPhone, FiMail, FiMapPin, FiGlobe } from "react-icons/fi";
import { Animate, Stagger } from "@/components/animations";
import type { ContactPageData } from "@/template/contact/types";

export interface ContactInfoCardProps {
  contactData: ContactPageData["contactInfo"];
}

export default function ContactInfoCard({ contactData }: ContactInfoCardProps) {
  return (
    <Stagger className="h-full">
      <div className="bg-white rounded-3xl p-5 sm:p-8 md:p-10 shadow-sm border border-gray-100/80 h-full flex flex-col justify-between">

        {/* Header Block */}
        <Animate as="div" variant="fadeUp" className="mb-8">
          <span className="text-xs font-bold tracking-[0.2em] text-gradient uppercase block mb-3">
            CONTACT US
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4 tracking-tight">
            Start Your Journey
          </h2>
          <p className="text-muted text-sm sm:text-base leading-relaxed">
            Have questions or want to collaborate? Reach out through any of our channels below.
          </p>
        </Animate>

        {/* Small Cards Grid/List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {/* Phone Card */}
          {contactData?.phone && (
            <Animate
              as="div"
              variant="fadeUp"
              className="group p-4 sm:p-5 bg-gray-50/60 hover:bg-white rounded-2xl border border-gray-100 hover:border-gray-200 shadow-none hover:shadow-md transition-all duration-300 flex flex-col justify-between min-w-0"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0 mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300">
                <FiPhone className="w-5 h-5" />
              </div>
              <div className="w-full min-w-0">
                <span className="text-xs text-muted font-medium block mb-1">
                  Call us for Inquiry
                </span>
                <a
                  href={`tel:${contactData.phone}`}
                  className="text-dark font-semibold text-sm sm:text-base hover:text-primary transition-colors block truncate"
                >
                  {contactData.phone}
                </a>
              </div>
            </Animate>
          )}

          {/* Email Card */}
          {contactData?.email && (
            <Animate
              as="div"
              variant="fadeUp"
              className="group p-4 sm:p-5 bg-gray-50/60 hover:bg-white rounded-2xl border border-gray-100 hover:border-gray-200 shadow-none hover:shadow-md transition-all duration-300 flex flex-col justify-between min-w-0"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0 mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300">
                <FiMail className="w-5 h-5" />
              </div>
              <div className="w-full min-w-0">
                <span className="text-xs text-muted font-medium block mb-1">
                  Email anytime
                </span>
                <a
                  href={`mailto:${contactData.email}`}
                  className="text-dark font-semibold text-sm sm:text-base hover:text-primary transition-colors block break-all"
                >
                  {contactData.email}
                </a>
              </div>
            </Animate>
          )}

          {/* Address Card (Full width on sm screens if needed) */}
          {contactData?.address && (
            <Animate
              as="div"
              variant="fadeUp"
              className="group p-4 sm:p-5 bg-gray-50/60 hover:bg-white rounded-2xl border border-gray-100 hover:border-gray-200 shadow-none hover:shadow-md transition-all duration-300 sm:col-span-2 flex items-start gap-3.5 sm:gap-4 min-w-0"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300 mt-0.5">
                <FiMapPin className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs text-muted font-medium block mb-1">
                  Visit Our Office
                </span>
                <address className="text-dark font-semibold text-sm sm:text-base not-italic leading-snug break-words">
                  {contactData.address}
                </address>
              </div>
            </Animate>
          )}

          {/* Website Card */}
          {contactData?.website && (
            <Animate
              as="div"
              variant="fadeUp"
              className="group p-4 sm:p-5 bg-gray-50/60 hover:bg-white rounded-2xl border border-gray-100 hover:border-gray-200 shadow-none hover:shadow-md transition-all duration-300 sm:col-span-2 flex items-start gap-3.5 sm:gap-4 min-w-0"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300 mt-0.5">
                <FiGlobe className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs text-muted font-medium block mb-1">
                  Website Url
                </span>
                <a
                  href={contactData.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark font-semibold text-sm sm:text-base hover:text-primary transition-colors block break-all"
                >
                  {contactData.website}
                </a>
              </div>
            </Animate>
          )}

        </div>
      </div>
    </Stagger>
  );
}
