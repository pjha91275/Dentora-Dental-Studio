import { CLINIC_INFO } from "@/data/clinicData";

export function Footer() {
  return (
    <footer className="border-t border-[#DCD7CE] bg-[#133C38] py-10 text-[#E3ECE9]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-lg font-semibold text-white">
            {CLINIC_INFO.brandName}
          </p>
          <p className="mt-1 text-xs text-[#C9D8D3]">
            {CLINIC_INFO.addressLine1} • {CLINIC_INFO.addressLine2}
          </p>
          <p className="mt-2 text-xs text-[#A5BDB6]">
            Fictional Business Prototype for Technical Assessment WEB-052. All
            clinicians, pricing, and bookings are synthetic.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-white"
        >
          <a href="#hero" className="hover:text-[#E6B89C]">
            Overview
          </a>
          <a href="#treatments" className="hover:text-[#E6B89C]">
            Treatments
          </a>
          <a href="#booking" className="hover:text-[#E6B89C]">
            Book &amp; Enquire
          </a>
        </nav>
      </div>
    </footer>
  );
}
