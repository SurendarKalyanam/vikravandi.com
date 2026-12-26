import { useMemo, useState } from "react";
import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Car,
  ChevronRight,
  HeartPulse,
  Home as HomeIcon,
  Laptop,
  MapPin,
  Phone,
  Search,
  ShoppingBag,
  Utensils,
  Wrench,
  Zap,
} from "lucide-react";

const categories = [
  { name: "Restaurants", icon: Utensils, color: "bg-orange-50 text-orange-600" },
  { name: "Hospitals", icon: HeartPulse, color: "bg-red-50 text-red-600" },
  { name: "Hotels", icon: Building2, color: "bg-blue-50 text-blue-600" },
  { name: "Home Services", icon: Wrench, color: "bg-violet-50 text-violet-600" },
  { name: "Automobile", icon: Car, color: "bg-emerald-50 text-emerald-600" },
  { name: "Shopping", icon: ShoppingBag, color: "bg-pink-50 text-pink-600" },
  { name: "Real Estate", icon: HomeIcon, color: "bg-cyan-50 text-cyan-700" },
  { name: "Electricians", icon: Zap, color: "bg-amber-50 text-amber-600" },
];

const businesses = [
  {
    name: "Sri Velan Pharmacy",
    category: "Pharmacy",
    address: "Main Road, Vikravandi",
    hours: "Open until 10:30 PM",
    accent: "from-emerald-500 to-teal-700",
  },
  {
    name: "Modern Dental Care",
    category: "Dentist",
    address: "Salem-Chennai Highway",
    hours: "Open until 8:00 PM",
    accent: "from-sky-500 to-indigo-700",
  },
  {
    name: "Siva Electronics",
    category: "Computer & Mobile",
    address: "Bus Stand Road",
    hours: "Open until 9:00 PM",
    accent: "from-slate-600 to-slate-900",
  },
  {
    name: "Royal Family Restaurant",
    category: "Restaurant",
    address: "Gandhi Nagar",
    hours: "Open now",
    accent: "from-orange-500 to-red-700",
  },
];

export const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBusinesses = useMemo(() => {
    return businesses.filter((business) => {
      const matchesCategory =
        selectedCategory === "All" ||
        business.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        selectedCategory === "Restaurants" && business.category === "Restaurant";
      return matchesCategory;
    });
  }, [selectedCategory]);

  return (
    <main>
      <section className="hero-grid relative overflow-hidden bg-[#edf4ff]">
        <div className="mx-auto max-w-[1180px] px-5 pb-16 pt-12 md:pb-20 md:pt-16">
          <div className="relative z-10 max-w-[760px]">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-[#1d63c5] shadow-sm">
              <MapPin className="h-3.5 w-3.5" />
              Discover Vikravandi
            </div>
            <h1 className="max-w-[700px] text-[38px] leading-[1.08] font-black tracking-tight text-slate-950 md:text-[58px]">
              Find the best local businesses
            </h1>
            <p className="mt-4 max-w-[620px] text-base leading-7 text-slate-600 md:text-lg">
              Search trusted shops, services and professionals around you.
            </p>

            <div className="mt-8 flex max-w-[760px] flex-col gap-2 md:flex-row">
              <label className="flex min-h-12 items-center gap-3 rounded-xl bg-white px-3 shadow-[0_8px_24px_rgba(30,64,175,.10)] md:w-[210px]">
                <MapPin className="h-5 w-5 text-slate-400" />
                <input
                  value="vikravandi"
                  disabled
                  className="w-full cursor-not-allowed outline-none"
                  aria-label="Location"
                />
              </label>
              <label className="flex min-h-12 items-center gap-2 rounded-xl bg-white px-3 shadow-[0_8px_24px_rgba(30,64,175,.10)] md:w-[180px]">
                <span className="text-sm font-bold text-slate-400">Category</span>
                <select
                  value={selectedCategory}
                  onChange={(event) => setSelectedCategory(event.target.value)}
                  className="min-w-0 flex-1 cursor-pointer bg-transparent outline-none"
                  aria-label="Category"
                >
                  <option value="All">All</option>
                  {categories.map(({ name }) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              <button
                onClick={() => document.getElementById("popular")?.scrollIntoView({ behavior: "smooth" })}
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#ef4a23] px-7 font-bold text-white shadow-sm transition hover:bg-[#d9431f]"
              >
                <Search className="h-4 w-4" />
                Search
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
              <span className="font-semibold text-slate-700">Popular:</span>
              {["Restaurants", "Hospitals", "Hotels", "Electricians"].map((item) => (
                <button
                  key={item}
                  onClick={() => setSelectedCategory(item)}
                  className="underline-offset-4 hover:text-[#1d63c5] hover:underline"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-[1180px] px-5 py-10">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1d63c5]">Explore</p>
              <h2 className="mt-1 text-2xl font-black text-slate-950">Browse categories</h2>
            </div>
            <button className="hidden items-center gap-1 text-sm font-bold text-[#1d63c5] sm:flex">
              View all <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {categories.map(({ name, icon: Icon, color }) => (
              <button
                key={name}
                onClick={() => setSelectedCategory(name)}
                className={`group flex min-h-[118px] flex-col items-center justify-center rounded-2xl border text-center transition ${
                  selectedCategory === name
                    ? "border-[#1d63c5] bg-blue-50 shadow-[0_8px_24px_rgba(29,99,197,.10)]"
                    : "border-slate-200 bg-white hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                }`}
              >
                <span className={`grid h-12 w-12 place-items-center rounded-xl ${color}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <span className="mt-3 text-sm font-bold text-slate-700">{name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="popular" className="bg-[#f7f9fc]">
        <div className="mx-auto max-w-[1180px] px-5 py-12 md:py-16">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1d63c5]">Recommended</p>
              <h2 className="mt-1 text-2xl font-black text-slate-950 md:text-3xl">Popular around Vikravandi</h2>
            </div>
            {selectedCategory !== "All" && (
              <button
                onClick={() => setSelectedCategory("All")}
                className="text-sm font-bold text-[#1d63c5]"
              >
                Clear filter
              </button>
            )}
          </div>

          {filteredBusinesses.length ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {filteredBusinesses.map((business) => (
                <article key={business.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className={`relative h-36 bg-gradient-to-br ${business.accent}`}>
                    <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,white_0,transparent_28%),radial-gradient(circle_at_80%_75%,white_0,transparent_25%)]" />
                    <div className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-xl bg-white text-slate-800 shadow-lg">
                      {business.category === "Restaurant" ? <Utensils className="h-6 w-6" /> :
                        business.category === "Dentist" ? <HeartPulse className="h-6 w-6" /> :
                        business.category === "Pharmacy" ? <BriefcaseBusiness className="h-6 w-6" /> :
                        <Laptop className="h-6 w-6" />}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-extrabold text-slate-950">{business.name}</h3>
                      <BadgeCheck className="h-5 w-5 shrink-0 fill-[#1d63c5] text-white" />
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{business.category}</p>
                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                      <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" />{business.address}</p>
                      <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" />{business.hours}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
              <Search className="mx-auto h-8 w-8 text-slate-300" />
              <h3 className="mt-3 font-bold text-slate-800">No businesses found</h3>
              <p className="mt-1 text-sm text-slate-500">Try another search or category.</p>
            </div>
          )}
        </div>
      </section>

      <section id="about" className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-5 px-5 py-8 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-xl font-black text-slate-950">Are you a local business?</h2>
            <p className="mt-1 text-sm text-slate-500">Join Vikravandi.in and reach customers near you.</p>
          </div>
          <button className="rounded-xl bg-[#1d63c5] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-[#174f9e]">
            Add your business
          </button>
        </div>
      </section>
    </main>
  );
};
