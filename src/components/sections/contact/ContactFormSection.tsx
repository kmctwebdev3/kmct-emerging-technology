import React from "react";
import Container from "@/components/layout/Container";
import ContactInfoCard from "./ContactInfoCard";
import ContactFormCard from "./ContactFormCard";
import type { ContactPageData } from "@/template/contact/types";

export interface ContactFormSectionProps {
  contactData: ContactPageData["contactInfo"];
}

export default function ContactFormSection({ contactData }: ContactFormSectionProps) {
  return (
    <section className="w-full py-16 md:py-24 bg-white relative">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column: Contact Info Card */}
          <ContactInfoCard contactData={contactData} />

          {/* Right Column: Form Card */}
          <ContactFormCard />
        </div>
      </Container>
    </section>
  );
}
