
import Link from "next/link";
import {
  Search,
  CalendarCheck,
  MessageCircle,
  Heart,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Explore Services",
    description:
      "Browse wedding services and discover vendors that match your needs and budget.",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "Choose Your Vendor",
    description:
      "Explore service details and select the perfect vendor for your special day.",
  },
  {
    number: "03",
    icon: CalendarCheck,
    title: "Book Your Service",
    description:
      "Submit your booking request and track its status from your dashboard.",
  },
  {
    number: "04",
    icon: Heart,
    title: "Enjoy Your Big Day",
    description:
      "Get ready to celebrate your wedding with less stress and more happiness.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-rose-50/60 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-widest text-rose-600">
            Simple & Easy
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            How WedPlan Works
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Planning your dream wedding is easier than ever.
            Just follow four simple steps.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-rose-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-bold text-rose-100">
                    {step.number}
                  </span>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
                    <Icon size={26} />
                  </div>
                </div>

                <h3 className="mt-7 text-xl font-bold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/browse-services"
            className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-rose-200 transition hover:bg-rose-700"
          >
            Start Planning Today
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
