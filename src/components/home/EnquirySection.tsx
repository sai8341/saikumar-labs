import ContactForm from "@/components/ui/ContactForm";

export function EnquirySection() {
  return (
    <section id="enquiry" className="border-t border-bg-border bg-[#FAFAF8] py-14 md:py-20">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <ContactForm
          title="Tell us what is not working"
          subtitle="Sai reads every enquiry and replies on WhatsApp."
          helpLabel="What is the problem?"
        />
      </div>
    </section>
  );
}
