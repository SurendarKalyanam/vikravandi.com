import { useMemo, useState } from "react";
import {
  BadgeCheck,
  Banknote,
  BriefcaseBusiness,
  Building2,
  Bus,
  Car,
  Church,
  ChevronDown,
  Clock3,
  Dumbbell,
  GraduationCap,
  HeartPulse,
  Home as HomeIcon,
  Landmark,
  Laptop,
  Leaf,
  MapPin,
  Phone,
  Scissors,
  Search,
  ShoppingBag,
  ShoppingBasket,
  Shirt,
  Utensils,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { Dialog } from "@base-ui/react/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const categories = [
  { name: "Restaurants", icon: Utensils, color: "bg-[#f8e9dc] text-[#bd6038]" },
  { name: "Hospitals", icon: HeartPulse, color: "bg-[#eee8f4] text-[#70439a]" },
  { name: "Hotels", icon: Building2, color: "bg-[#e8edf0] text-[#526b78]" },
  { name: "Home Services", icon: Wrench, color: "bg-[#eee9df] text-[#806b47]" },
  { name: "Automobile", icon: Car, color: "bg-[#eee8f4] text-[#70439a]" },
  { name: "Shopping", icon: ShoppingBag, color: "bg-[#f8e9dc] text-[#bd6038]" },
  { name: "Real Estate", icon: HomeIcon, color: "bg-[#e8edf0] text-[#526b78]" },
  { name: "Electricians", icon: Zap, color: "bg-[#eee9df] text-[#806b47]" },
  { name: "Education", icon: GraduationCap, color: "bg-[#e8edf0] text-[#526b78]" },
  { name: "Banks & Finance", icon: Landmark, color: "bg-[#eee8f4] text-[#70439a]" },
  { name: "Beauty & Salons", icon: Scissors, color: "bg-[#f8e9dc] text-[#bd6038]" },
  { name: "Clothing", icon: Shirt, color: "bg-[#eee9df] text-[#806b47]" },
  { name: "Grocery", icon: ShoppingBasket, color: "bg-[#eee8f4] text-[#70439a]" },
  { name: "Transport", icon: Bus, color: "bg-[#e8edf0] text-[#526b78]" },
  { name: "Fitness", icon: Dumbbell, color: "bg-[#eee9df] text-[#806b47]" },
  { name: "Agriculture", icon: Leaf, color: "bg-[#eee8f4] text-[#70439a]" },
  { name: "Government", icon: Banknote, color: "bg-[#e8edf0] text-[#526b78]" },
  { name: "Places of Worship", icon: Church, color: "bg-[#f8e9dc] text-[#bd6038]" },
];

const popularCategories = ["Restaurants", "Hospitals", "Hotels", "Electricians"] as const;

const businesses = [
  {
    name: "Sri Velan Pharmacy",
    category: "Pharmacy",
    address: "Main Road, Vikravandi",
    phone: "+91 00000 00001",
    hours: "Open until 10:30 PM",
    accent: "from-emerald-500 to-teal-700",
  },
  {
    name: "Modern Dental Care",
    category: "Dentist",
    address: "Salem-Chennai Highway",
    phone: "+91 00000 00002",
    hours: "Open until 8:00 PM",
    accent: "from-sky-500 to-indigo-700",
  },
  {
    name: "Siva Electronics",
    category: "Computer & Mobile",
    address: "Bus Stand Road",
    phone: "+91 00000 00003",
    hours: "Open until 9:00 PM",
    accent: "from-slate-600 to-slate-900",
  },
  {
    name: "Royal Family Restaurant",
    category: "Restaurant",
    address: "Gandhi Nagar",
    phone: "+91 00000 00004",
    hours: "Open now",
    accent: "from-orange-500 to-red-700",
  },
  {
    name: "Vikravandi Care Clinic",
    category: "Hospitals",
    address: "Main Road, Vikravandi",
    phone: "+91 00000 00005",
    hours: "Open until 9:00 PM",
    accent: "from-rose-500 to-red-700",
  },
  {
    name: "Green Park Lodge",
    category: "Hotels",
    address: "Salem-Chennai Highway",
    phone: "+91 00000 00006",
    hours: "Open 24 hours",
    accent: "from-cyan-500 to-blue-700",
  },
  {
    name: "Vikravandi Home Solutions",
    category: "Home Services",
    address: "Bus Stand Road",
    phone: "+91 00000 00007",
    hours: "Open until 6:00 PM",
    accent: "from-amber-500 to-orange-700",
  },
  {
    name: "Highway Auto Works",
    category: "Automobile",
    address: "Salem-Chennai Highway",
    phone: "+91 00000 00008",
    hours: "Open until 7:00 PM",
    accent: "from-zinc-500 to-slate-800",
  },
  {
    name: "Town Centre Stores",
    category: "Shopping",
    address: "Gandhi Nagar",
    phone: "+91 00000 00009",
    hours: "Open until 9:00 PM",
    accent: "from-fuchsia-500 to-purple-700",
  },
  {
    name: "Vikravandi Property Desk",
    category: "Real Estate",
    address: "Main Road, Vikravandi",
    phone: "+91 00000 00010",
    hours: "Open until 6:00 PM",
    accent: "from-blue-500 to-indigo-700",
  },
  {
    name: "Brightline Electricals",
    category: "Electricians",
    address: "Bus Stand Road",
    phone: "+91 00000 00011",
    hours: "Open until 8:00 PM",
    accent: "from-yellow-500 to-amber-700",
  },
  {
    name: "Sunrise Learning Centre",
    category: "Education",
    address: "Gandhi Nagar",
    phone: "+91 00000 00012",
    hours: "Open until 7:00 PM",
    accent: "from-violet-500 to-indigo-700",
  },
  {
    name: "Community Finance Services",
    category: "Banks & Finance",
    address: "Main Road, Vikravandi",
    phone: "+91 00000 00013",
    hours: "Open until 4:00 PM",
    accent: "from-emerald-500 to-green-800",
  },
  {
    name: "Blossom Beauty Studio",
    category: "Beauty & Salons",
    address: "Gandhi Nagar",
    phone: "+91 00000 00014",
    hours: "Open until 8:00 PM",
    accent: "from-pink-500 to-rose-700",
  },
  {
    name: "Everyday Clothing",
    category: "Clothing",
    address: "Bus Stand Road",
    phone: "+91 00000 00015",
    hours: "Open until 9:00 PM",
    accent: "from-purple-500 to-fuchsia-700",
  },
  {
    name: "Green Basket Grocers",
    category: "Grocery",
    address: "Main Road, Vikravandi",
    phone: "+91 00000 00016",
    hours: "Open until 10:00 PM",
    accent: "from-lime-500 to-green-700",
  },
  {
    name: "Town Link Transport",
    category: "Transport",
    address: "Vikravandi Bus Stand",
    phone: "+91 00000 00017",
    hours: "Open until 8:00 PM",
    accent: "from-sky-500 to-blue-800",
  },
  {
    name: "Active Life Fitness",
    category: "Fitness",
    address: "Gandhi Nagar",
    phone: "+91 00000 00018",
    hours: "Open until 9:00 PM",
    accent: "from-orange-500 to-red-700",
  },
  {
    name: "Harvest Field Supplies",
    category: "Agriculture",
    address: "Market Road, Vikravandi",
    phone: "+91 00000 00019",
    hours: "Open until 6:00 PM",
    accent: "from-green-500 to-emerald-800",
  },
  {
    name: "Town Service Centre",
    category: "Government",
    address: "Main Road, Vikravandi",
    phone: "+91 00000 00020",
    hours: "Open until 5:00 PM",
    accent: "from-slate-500 to-blue-800",
  },
  {
    name: "Vikravandi Community Hall",
    category: "Places of Worship",
    address: "Gandhi Nagar",
    phone: "+91 00000 00021",
    hours: "Open until 8:00 PM",
    accent: "from-amber-500 to-red-700",
  },
  {
    name: "Annapoorna Family Kitchen",
    category: "Restaurant",
    address: "Bus Stand Road",
    phone: "+91 00000 00022",
    hours: "Open until 10:00 PM",
    accent: "from-orange-500 to-red-700",
  },
  {
    name: "Highway Spice Corner",
    category: "Restaurant",
    address: "Salem-Chennai Highway",
    phone: "+91 00000 00023",
    hours: "Open until 11:00 PM",
    accent: "from-amber-500 to-rose-700",
  },
  {
    name: "Community Health Clinic",
    category: "Hospitals",
    address: "Gandhi Nagar",
    phone: "+91 00000 00024",
    hours: "Open until 8:00 PM",
    accent: "from-rose-500 to-pink-700",
  },
  {
    name: "Family Medical Centre",
    category: "Hospitals",
    address: "Bus Stand Road",
    phone: "+91 00000 00025",
    hours: "Open until 9:30 PM",
    accent: "from-red-500 to-rose-800",
  },
  {
    name: "Highway View Residency",
    category: "Hotels",
    address: "Main Road, Vikravandi",
    phone: "+91 00000 00026",
    hours: "Open 24 hours",
    accent: "from-cyan-500 to-indigo-700",
  },
  {
    name: "Green Leaf Guest House",
    category: "Hotels",
    address: "Gandhi Nagar",
    phone: "+91 00000 00027",
    hours: "Open 24 hours",
    accent: "from-teal-500 to-emerald-800",
  },
  {
    name: "QuickFix Electrical Services",
    category: "Electricians",
    address: "Main Road, Vikravandi",
    phone: "+91 00000 00028",
    hours: "Open until 7:00 PM",
    accent: "from-yellow-500 to-orange-700",
  },
];

export const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAllBusinesses, setShowAllBusinesses] = useState(false);

  const filteredBusinesses = useMemo(() => {
    return businesses.filter((business) => {
      const isPopularCategory = popularCategories.some(
        (category) =>
          business.category === category ||
          (category === "Restaurants" && business.category === "Restaurant"),
      );
      const matchesCategory =
        selectedCategory === "All" ||
        business.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        selectedCategory === "Restaurants" && business.category === "Restaurant";
      return isPopularCategory && matchesCategory;
    });
  }, [selectedCategory]);

  const visibleBusinesses = showAllBusinesses
    ? filteredBusinesses
    : filteredBusinesses.slice(0, 4);

  const selectCategory = (category: string) => {
    setSelectedCategory(category);
    setShowAllBusinesses(false);

    window.requestAnimationFrame(() => {
      document.getElementById("popular")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <main>
      <section className="hero-grid relative overflow-hidden bg-[#30203f] text-white">
        <div className="relative mx-auto flex max-w-[1180px] items-center justify-between gap-12 px-5 py-14 md:py-20">
          <div className="relative z-10 max-w-[700px]">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-[#d9c2ee]">
              <MapPin className="h-3.5 w-3.5" />
              YOUR TOWN, A LITTLE CLOSER
            </div>
            <h1 className="max-w-[700px] text-[40px] leading-[1.06] font-black tracking-tight text-white md:text-[64px]">
              Find good things, <span className="text-[#d9c2ee]">close to home.</span>
            </h1>
            <p className="mt-5 max-w-[560px] text-base leading-7 text-white/70 md:text-lg">
              Meet the shops, services and people that make Vikravandi feel like home.
            </p>

            <div className="mt-8 flex max-w-[760px] flex-col gap-2 rounded-2xl bg-white p-2 shadow-[0_18px_50px_rgba(8,24,16,.22)] md:flex-row">
              <label className="flex min-h-12 items-center gap-3 rounded-xl px-3 md:w-[210px]">
                <MapPin className="h-5 w-5 text-[#70439a]" />
                <Input
                  value="vikravandi"
                  disabled
                  className="h-auto w-full border-0 bg-transparent px-0 py-0 font-medium text-[#30243b] shadow-none outline-none focus-visible:border-0 focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-100"
                  aria-label="Location"
                />
              </label>
              <div className="flex min-h-12 items-center gap-2 rounded-xl border-y border-[#eceee8] px-3 md:w-[280px] md:border-y-0 md:border-l">
                <label htmlFor="business-category" className="shrink-0 text-sm font-semibold text-[#898f87]">Category</label>
                <Select value={selectedCategory} onValueChange={(value) => selectCategory(value ?? "All")}>
                  <SelectTrigger id="business-category" aria-label="Category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All categories</SelectItem>
                    {categories.map(({ name }) => (
                      <SelectItem key={name} value={name}>{name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <button
                onClick={() => document.getElementById("popular")?.scrollIntoView({ behavior: "smooth" })}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#8052a8] px-7 font-bold text-white transition hover:bg-[#6b408f] md:ml-auto"
              >
                <Search className="h-4 w-4" />
                Search
              </button>
            </div>

          </div>

          <div className="relative hidden h-[310px] w-[310px] shrink-0 items-center justify-center lg:flex" aria-hidden="true">
            <div className="absolute inset-0 rounded-full border border-white/10" />
            <div className="absolute inset-7 rounded-full border border-dashed border-white/15" />
            <div className="absolute inset-[58px] rounded-full bg-[#c8a9e2]/15" />
            <div className="relative w-[230px] rounded-3xl border border-white/15 bg-[#3d2b50] p-5 shadow-2xl shadow-black/20">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#d9c2ee] text-[#30203f]"><MapPin className="h-5 w-5" /></span>
                <span className="rounded-full bg-[#c8a9e2]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#dfcef0]">Right here</span>
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">A good place to start</p>
              <p className="mt-1 text-xl font-bold text-white">Vikravandi</p>
              <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                <span className="text-2xl font-black text-[#d9c2ee]">Local</span>
                <span className="text-xs leading-5 text-white/60">find what you need<br />around the corner</span>
              </div>
            </div>
            <span className="absolute right-2 top-10 h-3 w-3 rounded-full bg-[#d9c2ee] shadow-[0_0_24px_8px_rgba(217,194,238,.2)]" />
            <span className="absolute bottom-8 left-4 h-2 w-2 rounded-full bg-[#b795d0]" />
          </div>
        </div>
      </section>

      <section id="categories" className="border-b border-[#e8dff0] bg-[#fbf9fd]">
        <div className="mx-auto max-w-[1180px] px-5 py-10">
          <div className="mb-6 flex items-end justify-between">
            <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8052a8]">Explore</p>
                <h2 className="mt-1 text-2xl font-black text-[#30243b]">Browse categories</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {categories.map(({ name, icon: Icon, color }) => (
              <button
                key={name}
                onClick={() => selectCategory(name)}
                className={`group flex min-h-[118px] flex-col items-center justify-center rounded-2xl border text-center transition ${
                  selectedCategory === name
                    ? "border-[#70439a] bg-[#f0e8f7] shadow-[0_8px_24px_rgba(80,44,112,.12)]"
                    : "border-[#e8dff0] bg-white hover:-translate-y-1 hover:border-[#bea6d2] hover:shadow-[0_12px_28px_rgba(63,38,82,.08)]"
                }`}
              >
                <span className={`grid h-12 w-12 place-items-center rounded-xl ${color}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <span className="mt-3 text-sm font-bold text-[#574666]">{name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="popular" className="bg-[#f4f0f8]">
        <div className="mx-auto max-w-[1180px] px-5 py-12 md:py-16">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8052a8]">Handpicked nearby</p>
              <h2 className="mt-1 text-2xl font-black text-[#30243b] md:text-3xl">Popular around Vikravandi</h2>
            </div>
            {selectedCategory !== "All" && (
              <button
                onClick={() => setSelectedCategory("All")}
                className="text-sm font-bold text-[#70439a] underline-offset-4 hover:underline"
              >
                Clear filter
              </button>
            )}
          </div>

          {filteredBusinesses.length ? (
            <div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {visibleBusinesses.map((business) => (
                <article key={business.name} className="overflow-hidden rounded-3xl border border-[#e7e5dd] bg-white shadow-[0_4px_18px_rgba(38,55,45,.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(38,55,45,.12)]">
                  <div className={`relative h-36 bg-gradient-to-br ${business.accent}`}>
                    <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,white_0,transparent_28%),radial-gradient(circle_at_80%_75%,white_0,transparent_25%)]" />
                    <div className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-2xl bg-[#fbf9fd] text-[#574666] shadow-lg">
                      {business.category === "Restaurant" ? <Utensils className="h-6 w-6" /> :
                        business.category === "Dentist" ? <HeartPulse className="h-6 w-6" /> :
                        business.category === "Pharmacy" ? <BriefcaseBusiness className="h-6 w-6" /> :
                        <Laptop className="h-6 w-6" />}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-extrabold text-[#30243b]">{business.name}</h3>
                      <BadgeCheck className="h-5 w-5 shrink-0 fill-[#70439a] text-white" />
                    </div>
                    <p className="mt-1 text-sm text-[#888d84]">{business.category}</p>
                    <div className="mt-4 space-y-2 border-t border-[#efeee9] pt-4 text-xs text-[#737a70]">
                      <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" />{business.address}</p>
                      <a className="flex items-center gap-2 hover:text-[#70439a]" href={`tel:${business.phone.replaceAll(" ", "")}`}>
                        <Phone className="h-3.5 w-3.5 shrink-0" />{business.phone}
                      </a>
                      <p className="flex items-center gap-2"><Clock3 className="h-3.5 w-3.5 shrink-0" />{business.hours}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {filteredBusinesses.length > 4 && (
              <div className="mt-8 flex justify-center">
                <Button
                  variant="outline"
                  onClick={() => setShowAllBusinesses((showAll) => !showAll)}
                  className="h-11 rounded-xl border-[#d8c5e8] bg-white px-6 font-bold text-[#70439a] hover:bg-[#f0e8f7] hover:text-[#30243b]"
                >
                  {showAllBusinesses ? "Show less" : "View more"}
                  <ChevronDown className={`size-4 transition-transform ${showAllBusinesses ? "rotate-180" : ""}`} />
                </Button>
              </div>
            )}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-[#cbcfc5] bg-white py-16 text-center">
              <Search className="mx-auto h-8 w-8 text-[#aeb5a9]" />
              <h3 className="mt-3 font-bold text-[#574666]">No businesses found</h3>
              <p className="mt-1 text-sm text-[#888d84]">Try another search or category.</p>
            </div>
          )}
        </div>
      </section>

      <section id="about" className="border-t border-[#e8dff0] bg-[#fbf9fd]">
        <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-5 px-5 py-10 text-center md:flex-row md:text-left">
          <div>
              <h2 className="text-xl font-black text-[#30243b]">Are you a local business?</h2>
              <p className="mt-1 text-sm text-[#786d80]">Join Vikravandi.in and reach customers near you.</p>
          </div>
          <Dialog.Root>
            <Dialog.Trigger className="rounded-xl bg-[#70439a] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#70439a]/20 transition hover:bg-[#59347e]">
              Add your business
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className="fixed inset-0 z-[1000] bg-[#20152a]/60 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
              <Dialog.Popup className="fixed left-1/2 top-1/2 z-[1001] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-[#e8dff0] bg-[#fbf9fd] p-6 text-[#30243b] shadow-2xl outline-none sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8052a8]">Grow local</p>
                    <Dialog.Title className="mt-2 text-2xl font-black">Add your business</Dialog.Title>
                    <Dialog.Description className="mt-2 text-sm leading-6 text-[#786d80]">
                      Get in touch to add your business to the Vikravandi directory.
                    </Dialog.Description>
                  </div>
                  <Dialog.Close aria-label="Close dialog" className="grid size-9 shrink-0 place-items-center rounded-full text-[#786d80] transition hover:bg-[#f0e8f7] hover:text-[#30243b]">
                    <X className="size-4" />
                  </Dialog.Close>
                </div>

                <a
                  href="tel:+918825549745"
                  className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#eee8f4] px-4 py-3 font-bold text-[#59347e] transition hover:bg-[#e4d6f0]"
                >
                  <Phone className="size-4" />
                  +91 8825549745
                </a>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </section>
    </main>
  );
};