import { Mail, MapPin, Phone } from "lucide-react";

const contactItems = [
  { icon: Mail, label: "Email", value: "Add your email address" },
  { icon: Phone, label: "Phone", value: "Add your phone number" },
  { icon: MapPin, label: "Location", value: "Add your city or region" },
];

export default function ContactSection() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-[#fbfaf8] py-20 sm:scroll-mt-24 sm:py-28"
      id="contact"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20 lg:px-12">
        <div>
          <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-neutral-500 uppercase">
            <span className="h-px w-8 bg-amber-600" />
            Contact
          </p>
          <h2
            className="mt-5 text-3xl leading-tight font-medium tracking-[-0.04em] text-neutral-950 sm:text-5xl"
            id="contact-heading"
          >
            Let&apos;s build something lasting.
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-neutral-500 sm:text-base sm:leading-8">
            Add your contact details here so clients, collaborators, and
            employers can reach you.
          </p>
        </div>

        <div className="grid border-t border-neutral-200 sm:grid-cols-3">
          {contactItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                className="border-b border-neutral-200 py-5 sm:border-r sm:px-5 sm:py-6 first:sm:pl-0 last:sm:border-r-0 last:sm:pr-0"
                key={item.label}
              >
                <Icon
                  aria-hidden="true"
                  className="text-amber-700"
                  size={18}
                />
                <h3 className="mt-4 text-[10px] font-semibold tracking-[0.14em] text-neutral-900 uppercase">
                  {item.label}
                </h3>
                <p className="mt-2 text-xs leading-5 text-neutral-500">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
