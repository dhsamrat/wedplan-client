
import {
  ShieldCheck,
  HeartHandshake,
  Clock,
  Star,
  Wallet,
  Headset,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Vendors",
    description:
      "Discover wedding professionals and service providers in one convenient place.",
  },
  {
    icon: HeartHandshake,
    title: "Easy Booking",
    description:
      "Connect with vendors and submit booking requests without unnecessary hassle.",
  },
  {
    icon: Clock,
    title: "Save Your Time",
    description:
      "Explore multiple wedding services from one platform instead of searching everywhere.",
  },
  {
    icon: Star,
    title: "Quality Services",
    description:
      "Explore services reviewed by our admin team before appearing publicly.",
  },
  {
    icon: Wallet,
    title: "Compare Your Options",
    description:
      "Explore different service options and prices to plan within your budget.",
  },
  {
    icon: Headset,
    title: "Convenient Management",
    description:
      "Keep your bookings and wedding service information organized in one place.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-widest text-rose-600">
            Why WedPlan?
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Making Wedding Planning Easier
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Your special day deserves the best planning experience.
            WedPlan brings essential wedding services together in one place.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
