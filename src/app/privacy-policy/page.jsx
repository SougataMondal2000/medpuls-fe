import React from "react";

const sections = [
  {
    id: "01",
    title: "Introduction",
    content: [
      "Welcome to MedPuls. We respect your privacy and are committed to protecting the personal information of individuals who access or use our platform.",
      "This Privacy Policy explains how MedPuls collects, uses, stores, processes and protects information when healthcare professionals, clinics, chemists and other authorized users access our services.",
      "By using MedPuls, you acknowledge that you have read this Privacy Policy. Where consent is legally required, we will obtain it separately.",
    ],
  },
  {
    id: "02",
    title: "Information We Collect",
    content: [
      "Depending on how you use our platform, we may collect the following categories of information:",
    ],
    bullets: [
      "Account information: Name, email address, phone number, login credentials and professional details.",
      "Practice information: Clinic or pharmacy name, business address and other information related to your professional practice.",
      "Patient information: Patient names, contact details, medical history and other records entered by authorized healthcare professionals.",
      "Medical information: Prescriptions, medicines, treatment records, consultation details and related healthcare information.",
      "Billing information: Medical bills, invoices, transaction records and billing-related details.",
      "Technical information: IP address, browser type, device information, access logs and usage data.",
    ],
  },
  {
    id: "03",
    title: "How We Use Your Information",
    content: [
      "We use collected information for legitimate operational purposes, including:",
    ],
    bullets: [
      "Creating and maintaining user accounts.",
      "Providing patient management and medical record functionality.",
      "Managing prescriptions, medicine lists and billing workflows.",
      "Maintaining and improving the performance of our platform.",
      "Providing customer support and responding to enquiries.",
      "Maintaining platform security and preventing unauthorized access.",
      "Meeting applicable legal and regulatory obligations.",
    ],
  },
  {
    id: "04",
    title: "Patient Data and Medical Records",
    content: [
      "MedPuls provides tools that allow authorized healthcare professionals to maintain patient records, medical histories, prescriptions and other healthcare-related information.",
      "Healthcare professionals and organizations using MedPuls are responsible for ensuring that they have the appropriate legal authority, notices and permissions to collect and enter patient information into the platform.",
      "Users must ensure that patient information is accessed only by authorized individuals and is used only for appropriate and lawful purposes.",
      "MedPuls will handle patient information in accordance with its applicable contractual obligations and privacy and security requirements.",
    ],
  },
  {
    id: "05",
    title: "Data Sharing and Disclosure",
    content: [
      "We do not sell personal information or patient medical records.",
      "Information may be shared only where necessary for the operation of the platform or where legally permitted, including:",
    ],
    bullets: [
      "Service providers that support hosting, infrastructure, security and technical operations.",
      "Authorized personnel who require access to provide platform support and maintenance.",
      "Legal or regulatory authorities when disclosure is required by applicable law.",
      "Other parties where you have provided appropriate authorization or consent.",
    ],
  },
  {
    id: "06",
    title: "Data Storage and Security",
    content: [
      "We take reasonable technical and organizational measures designed to protect information against unauthorized access, disclosure, alteration, loss or destruction.",
      "These measures may include access restrictions, authentication mechanisms, secure infrastructure and appropriate operational safeguards.",
      "No online platform or electronic storage system can guarantee absolute security. Users should also take appropriate steps to protect their accounts and login credentials.",
    ],
  },
  {
    id: "07",
    title: "Data Retention",
    content: [
      "We retain information for as long as necessary to provide our services, fulfill contractual obligations, resolve disputes, maintain records and comply with applicable legal requirements.",
      "Retention periods may vary depending on the type of information and the purpose for which it is processed.",
      "Where information is no longer required, we will take appropriate steps to delete or anonymize it, subject to applicable legal retention requirements.",
    ],
  },
  {
    id: "08",
    title: "Your Rights and Choices",
    content: [
      "Depending on applicable law and your relationship with MedPuls, you may have rights relating to your personal information, including:",
    ],
    bullets: [
      "Requesting access to personal information held about you.",
      "Requesting correction or updating of inaccurate information.",
      "Requesting deletion of information where legally applicable.",
      "Withdrawing consent where processing is based on consent.",
      "Raising a grievance or privacy-related concern.",
    ],
    after:
      "Healthcare professionals should direct patient-related requests through the appropriate healthcare provider or organization responsible for the relevant records, where applicable.",
  },
  {
    id: "09",
    title: "Cookies and Website Technologies",
    content: [
      "Our website or platform may use cookies and similar technologies to maintain sessions, improve functionality, understand usage and enhance the user experience.",
      "You may be able to manage cookie preferences through your browser settings. Disabling certain cookies may affect some platform functionality.",
    ],
  },
  {
    id: "10",
    title: "Third-Party Services",
    content: [
      "MedPuls may rely on third-party services for hosting, infrastructure, analytics, communication and other operational requirements.",
      "These third-party providers may process information in accordance with their own privacy policies and applicable agreements. We encourage users to review relevant third-party privacy notices where appropriate.",
    ],
  },
  {
    id: "11",
    title: "Children's Privacy",
    content: [
      "MedPuls is designed primarily for healthcare professionals and organizations. Where information relating to minors is entered into the platform as part of healthcare records, it must be handled by authorized individuals in accordance with applicable laws and requirements.",
      "We do not knowingly collect children's personal information directly through our website for independent account registration.",
    ],
  },
  {
    id: "12",
    title: "Changes to This Privacy Policy",
    content: [
      "We may update this Privacy Policy from time to time to reflect changes in our services, operational practices or applicable legal requirements.",
      "Any updated version will be published on this page with a revised effective date. We encourage users to review this page periodically.",
    ],
  },
  {
    id: "13",
    title: "Contact and Grievances",
    content: [
      "If you have questions, concerns or requests regarding this Privacy Policy or the handling of your personal information, you can contact the MedPuls team using the details below.",
    ],
  },
];

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen overflow-hidden bg-white font-sans text-slate-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-emerald-950/5 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-800 text-xl font-bold text-white shadow-lg shadow-emerald-900/20">
              +
            </div>
            <div>
              <span className="block text-lg font-extrabold tracking-tight text-slate-900">
                Med<span className="text-emerald-700">Puls</span>
              </span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Practice management
              </span>
            </div>
          </a>

          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-200 px-5 py-2.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50"
          >
            Back to Home
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#f3faf6]">
        <div className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Your privacy matters
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Privacy
              <span className="text-emerald-700"> Policy.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              At MedPuls, protecting personal information and maintaining the
              confidentiality of healthcare-related data are important
              priorities. Learn how we handle and safeguard information across
              our platform.
            </p>

            <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Effective date: 1st January 2027
            </p>
          </div>
        </div>
      </section>

      {/* POLICY CONTENT */}
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[250px_1fr] lg:px-10 lg:py-28">
        {/* TABLE OF CONTENTS */}
        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <div className="rounded-2xl border border-slate-100 bg-[#f8fbf9] p-6">
            <h3 className="text-sm font-extrabold text-slate-900">
              On this page
            </h3>

            <div className="mt-5 space-y-3">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#section-${section.id}`}
                  className="flex items-center gap-3 text-xs font-medium leading-5 text-slate-500 transition hover:text-emerald-700"
                >
                  <span className="text-[10px] font-bold text-emerald-600">
                    {section.id}
                  </span>
                  {section.title}
                </a>
              ))}
            </div>
          </div>
        </aside>

        {/* POLICY SECTIONS */}
        <div className="max-w-3xl">
          <div className="mb-12 border-b border-slate-100 pb-10">
            <p className="text-sm leading-8 text-slate-500">
              This document describes the privacy practices applicable to the
              MedPuls website and platform. Please read it carefully to
              understand how information is handled when you use our services.
            </p>
          </div>

          {sections.map((section) => (
            <article
              key={section.id}
              id={`section-${section.id}`}
              className="scroll-mt-28 border-b border-slate-100 py-9 first:pt-0"
            >
              <div className="flex items-start gap-5">
                <span className="mt-1 text-sm font-bold text-emerald-600">
                  {section.id}
                </span>

                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                    {section.title}
                  </h2>

                  <div className="mt-5 space-y-4 text-sm leading-8 text-slate-500">
                    {section.content.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bullets && (
                    <ul className="mt-5 space-y-3">
                      {section.bullets.map((bullet, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-sm leading-7 text-slate-500"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.after && (
                    <p className="mt-5 text-sm leading-8 text-slate-500">
                      {section.after}
                    </p>
                  )}

                  {section.id === "13" && (
                    <div className="mt-7 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6">
                      <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
                        Contact MedPuls
                      </p>

                      <p className="mt-3 text-sm text-slate-600">
                        Email us for privacy-related enquiries and support.
                      </p>

                      <a
                        href="mailto:sougataofficial362000@gmail.com"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:text-emerald-950"
                      >
                        sougataofficial362000@gmail.com <ArrowIcon />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}

          <div className="mt-12 rounded-2xl bg-[#f3faf6] p-7">
            <p className="text-sm font-bold text-emerald-900">
              Thank you for trusting MedPuls.
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-500">
              We appreciate your trust and remain committed to responsible
              information handling and the continuous improvement of our
              platform.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row sm:px-8 lg:px-10">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-800 text-sm font-bold text-white">
              +
            </div>
            <span className="text-sm font-extrabold text-slate-900">
              Med<span className="text-emerald-700">Puls</span>
            </span>
          </a>

          <div className="flex items-center gap-6">
            <a
              href="/"
              className="text-xs font-medium text-slate-500 transition hover:text-emerald-700"
            >
              Go back
            </a>

            <a
              href="#top"
              className="text-xs font-medium text-slate-500 transition hover:text-emerald-700"
            >
              Back to Top ↑
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
