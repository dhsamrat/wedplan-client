
import Link from "next/link";
import {
  Camera,
  Building2,
  Flower2,
  Utensils,
  Sparkles,
  Shirt,
  ArrowUpRight,
} from "lucide-react";

const categories = [
  {
    name: "Photography & Videography",
    description: "Capture every beautiful moment.",
    icon: Camera,
  },
  {
    name: "Wedding Venues",
    description: "Find the perfect place to celebrate.",
    icon: Building2,
  },
  {
    name: "Decoration & Florist",
    description: "Create your dream wedding atmosphere.",
    icon: Flower2,
  },
  {
    name: "Catering Services",
    description: "Delight your guests with delicious food.",
    icon: Utensils,
  },
  {
    name: "Makeup & Styling",
    description: "Look and feel your absolute best.",
    icon: Sparkles,
  },
  {
    name: "Wedding Fashion",
    description: "Discover your perfect wedding outfit.",
    icon: Shirt,
  },
];

export default function CategoriesSection() {
  return (
    <section className="bg-rose-50/60 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-widest text-rose-600">
            Explore Categories
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Everything You Need for Your Wedding
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            From beautiful venues to talented photographers, discover
            all the services you need in one place.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.name}
                href={`/browse-services?category=${encodeURIComponent(category.name)}`}
                className="group rounded-2xl border border-rose-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 transition group-hover:bg-rose-600 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <ArrowUpRight
                    size={21}
                    className="text-gray-400 transition group-hover:text-rose-600"
                  />
                </div>

                <h3 className="mt-6 text-lg font-bold text-gray-900">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {category.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
