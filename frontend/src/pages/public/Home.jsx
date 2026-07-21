// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { ArrowRight, Bell, MapPin, Shield, BarChart3, Utensils, Users, Building2, Heart } from "lucide-react";

// function Stat({ value, label }) {
//   return (
//     <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#334155] dark:bg-[#1E293B]">
//       <div className="text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">{value}</div>
//       <div className="mt-1 text-sm text-[#6B7280] dark:text-[#94A3B8]">{label}</div>
//     </div>
//   );
// }

// function Step({ n, title, desc }) {
//   return (
//     <div className="relative rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#334155] dark:bg-[#1E293B]">
//       <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-sm font-bold text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#3B82F6]">{n}</div>
//       <h3 className="text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">{title}</h3>
//       <p className="mt-1 text-sm text-[#6B7280] dark:text-[#94A3B8]">{desc}</p>
//     </div>
//   );
// }

// function Feature({ icon: Icon, title, desc }) {
//   return (
//     <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#334155] dark:bg-[#1E293B]">
//       <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#2563EB] dark:bg-[#0F172A] dark:text-[#3B82F6]">
//         <Icon className="h-5 w-5" />
//       </div>
//       <h3 className="font-semibold text-[#111827] dark:text-[#F8FAFC]">{title}</h3>
//       <p className="mt-1 text-sm text-[#6B7280] dark:text-[#94A3B8]">{desc}</p>
//     </div>
//   );
// }

// export default function Home() {
//   return (
//     <div>
//       {/* Hero */}
//      {/* Hero */}

// <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-white dark:from-[#0F172A] dark:to-[#111827]">
//   <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
//     <div className="grid items-center gap-16 lg:grid-cols-2">

//       {/* Left side */}

//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.7 }}
//       >
//         <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-sm dark:border-[#334155] dark:bg-[#1E293B]">
//           <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
//           Saving food. Feeding people.
//         </div>

//         <h1 className="text-5xl font-bold leading-tight text-[#111827] dark:text-white lg:text-7xl">
//           Turn surplus food into hope.
//         </h1>

//         <p className="mt-6 max-w-xl text-lg text-[#6B7280] dark:text-[#94A3B8]">
//           FoodBridge connects restaurants, marriage halls, hotels, and donors
//           with NGOs and foundations in real time.
//         </p>

//         <div className="mt-8 flex flex-wrap gap-4">
//           <Link
//             to="/register"
//             className="rounded-xl bg-[#2563EB] px-6 py-3 font-semibold text-white transition hover:bg-[#1D4ED8]"
//           >
//             Donate Food
//           </Link>

//           <Link
//             to="/register"
//             className="rounded-xl border border-[#E5E7EB] px-6 py-3 font-semibold dark:border-[#334155]"
//           >
//             Find Donations
//           </Link>
//         </div>
//       </motion.div>

//       {/* Right side */}

//       <motion.div
//         initial={{ opacity: 0, x: 40 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.8 }}
//         className="relative"
//       >

//         <div className="rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-2xl dark:border-[#334155] dark:bg-[#1E293B]">

//           <div className="space-y-8">

//             <div className="flex items-center gap-5">
//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
//                 🍽️
//               </div>

//               <div>
//                 <h3 className="font-bold">
//                   Restaurants & Donors
//                 </h3>

//                 <p className="text-sm text-[#6B7280]">
//                   Share excess food.
//                 </p>
//               </div>
//             </div>

//             <div className="flex justify-center text-4xl">
//               ↓
//             </div>

//             <div className="flex items-center gap-5">
//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100">
//                 🌉
//               </div>

//               <div>
//                 <h3 className="font-bold">
//                   FoodBridge
//                 </h3>

//                 <p className="text-sm text-[#6B7280]">
//                   Matches nearby foundations.
//                 </p>
//               </div>
//             </div>

//             <div className="flex justify-center text-4xl">
//               ↓
//             </div>

//             <div className="flex items-center gap-5">
//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100">
//                 ❤️
//               </div>

//               <div>
//                 <h3 className="font-bold">
//                   People in Need
//                 </h3>

//                 <p className="text-sm text-[#6B7280]">
//                   Food reaches them quickly.
//                 </p>
//               </div>
//             </div>

//           </div>
//         </div>

//       </motion.div>

//     </div>
//   </div>
// </section>

// {/* Problem + Solution */}

// <section className="bg-[#F8FAFC] py-20 dark:bg-[#0F172A]">
//   <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

//     <div className="text-center">
//       <h2 className="text-4xl font-bold">
//         Why FoodBridge?
//       </h2>

//       <p className="mt-4 text-[#6B7280] dark:text-[#94A3B8]">
//         Millions of meals are wasted while many people still go hungry.
//       </p>
//     </div>

//     <div className="mt-12 grid gap-6 md:grid-cols-3">

//       <div className="rounded-2xl bg-white p-8 shadow dark:bg-[#1E293B]">
//         <div className="text-5xl">🗑️</div>

//         <h3 className="mt-4 text-xl font-bold">
//           Food Waste
//         </h3>

//         <p className="mt-2 text-[#6B7280]">
//           Hotels and marriage halls throw away tons of food every day.
//         </p>
//       </div>

//       <div className="rounded-2xl bg-white p-8 shadow dark:bg-[#1E293B]">
//         <div className="text-5xl">🏢</div>

//         <h3 className="mt-4 text-xl font-bold">
//           NGOs Need Support
//         </h3>

//         <p className="mt-2 text-[#6B7280]">
//           Foundations struggle to find fresh food nearby.
//         </p>
//       </div>

//       <div className="rounded-2xl bg-white p-8 shadow dark:bg-[#1E293B]">
//         <div className="text-5xl">❤️</div>

//         <h3 className="mt-4 text-xl font-bold">
//           Real Impact
//         </h3>

//         <p className="mt-2 text-[#6B7280]">
//           FoodBridge connects both instantly.
//         </p>
//       </div>

//     </div>
//   </div>
// </section>

//       {/* How it works */}
//       <section className="border-y border-[#E5E7EB] bg-white py-20 dark:border-[#334155] dark:bg-[#0F172A]/50">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="max-w-2xl">
//             <h2 className="font-display text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC] sm:text-4xl">How FoodBridge works</h2>
//             <p className="mt-3 text-[#6B7280] dark:text-[#94A3B8]">A simple, real-time flow from surplus to service — with no middlemen and full transparency.</p>
//           </div>
//           <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
//             <Step n="1" title="Donor lists food" desc="Restaurants or halls create a donation with photo, quantity, and pickup window." />
//             <Step n="2" title="Foundation discovers" desc="Nearby NGOs get instant matches based on location and capacity." />
//             <Step n="3" title="Request is sent" desc="Foundations request the donation with a short message." />
//             <Step n="4" title="Donor accepts" desc="One tap to approve and unlock contact + address." />
//             <Step n="5" title="Food delivered" desc="Volunteer pickup happens before expiry — every meal tracked." />
//           </div>
//         </div>
//       </section>

//       {/* Features */}
//       <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
//         <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           <Feature icon={MapPin} title="Nearby matching" desc="Automatic proximity-based donation discovery for foundations." />
//           <Feature icon={Bell} title="Real-time alerts" desc="Socket-powered notifications the moment new food is posted." />
//           <Feature icon={Shield} title="Secure auth" desc="JWT-based role protection for donors, foundations and admins." />
//           <Feature icon={BarChart3} title="Analytics" desc="Track meals shared, impact metrics, and delivery outcomes." />
//         </div>
//       </section>

//       {/* Roles CTA */}
//       <section className="border-t border-[#E5E7EB] bg-[#F8FAFC] py-20 dark:border-[#334155] dark:bg-[#0F172A]">
//         <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
//           {[
//             { icon: Utensils, role: "Donor", desc: "Restaurants, halls, hotels — list surplus in seconds." },
//             { icon: Building2, role: "Foundation", desc: "NGOs and shelters — request nearby food in real time." },
//             { icon: Heart, role: "Individual", desc: "Home cooks — donate excess meals responsibly." },
//           ].map((r, i) => (
//             <div key={i} className="rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#334155] dark:bg-[#1E293B]">
//               <r.icon className="h-5 w-5 text-[#2563EB]" />
//               <h3 className="mt-3 text-lg font-semibold text-[#111827] dark:text-[#F8FAFC]">{r.role}</h3>
//               <p className="mt-1 text-sm text-[#6B7280] dark:text-[#94A3B8]">{r.desc}</p>
//               <Link to="/register" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#2563EB] hover:underline">
//                 Get started <ArrowRight className="h-3.5 w-3.5" />
//               </Link>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

import { motion } from "framer-motion";
import {
  ArrowRight,
  Utensils,
  Building2,
  HeartHandshake,
  MapPin,
  Bell,
  ShieldCheck,
  Users,
  Package,
  Clock,
} from "lucide-react";

import { Link } from "react-router-dom";

const stats = [
  {
    label: "Meals Shared",
    value: "128K+",
  },
  {
    label: "Foundations",
    value: "640+",
  },
  {
    label: "People Helped",
    value: "52K+",
  },
  {
    label: "Food Saved",
    value: "42 Tons",
  },
];

const steps = [
  {
    icon: Utensils,
    title: "Donor posts food",
    text: "Restaurants and donors upload surplus food.",
  },
  {
    icon: Bell,
    title: "NGOs receive alerts",
    text: "Nearby foundations instantly receive notifications.",
  },
  {
    icon: HeartHandshake,
    title: "Request & accept",
    text: "Foundations request donations and donors approve them.",
  },
  {
    icon: Package,
    title: "Food delivered",
    text: "Fresh food reaches people before expiry.",
  },
];

const features = [
  {
    icon: MapPin,
    title: "Nearby matching",
    text: "Find food donations near your location.",
  },
  {
    icon: Clock,
    title: "Real-time updates",
    text: "Live request and notification system.",
  },
  {
    icon: ShieldCheck,
    title: "Verified foundations",
    text: "Admin verifies NGOs and foundations.",
  },
];

const roles = [
  {
    title: "Donor",
    icon: "🍽️",
    text: "Share excess food from restaurants, hotels, and events.",
  },
  {
    title: "Foundation",
    icon: "🏢",
    text: "Find nearby donations and help communities.",
  },
  {
    title: "Admin",
    icon: "🛡️",
    text: "Manage users, verify NGOs, and monitor activity.",
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden bg-[#F8FAFC] dark:bg-[#0F172A]">
      {/* HERO */}

      <section className="relative">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* LEFT */}

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-sm shadow-sm dark:border-[#334155] dark:bg-[#1E293B]">
                <span className="h-2 w-2 rounded-full bg-[#2563EB]" />

                Live in 25+ cities
              </div>

              <h1 className="text-5xl font-bold leading-tight text-[#111827] dark:text-white lg:text-7xl">
                Connecting Surplus Food With People Who Need It
              </h1>

              <p className="mt-6 max-w-xl text-lg text-[#6B7280] dark:text-[#94A3B8]">
                FoodBridge helps restaurants, hotels, wedding halls, and donors
                share surplus food with NGOs and foundations in real time.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/register"
                  className="flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 font-semibold text-white transition hover:bg-[#1D4ED8]"
                >
                  Donate Food

                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/register"
                  className="rounded-xl border border-[#E5E7EB] bg-white px-6 py-3 font-semibold transition hover:bg-[#F1F5F9] dark:border-[#334155] dark:bg-[#1E293B]"
                >
                  Find Donations
                </Link>
              </div>
            </motion.div>

            {/* RIGHT */}

            <motion.div
              initial={{
                opacity: 0,
                x: 40,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.8,
              }}
              className="relative"
            >
              <div className="rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-2xl dark:border-[#334155] dark:bg-[#1E293B]">
                <div className="space-y-8">
                  <motion.div
                    whileHover={{
                      scale: 1.03,
                    }}
                    className="flex items-center gap-4 rounded-2xl border p-4"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                      🍽️
                    </div>

                    <div>
                      <h3 className="font-bold">
                        Donors & Restaurants
                      </h3>

                      <p className="text-sm text-[#6B7280]">
                        Upload surplus food.
                      </p>
                    </div>
                  </motion.div>

                  <div className="flex justify-center text-4xl">
                    ↓
                  </div>

                  <motion.div
                    whileHover={{
                      scale: 1.03,
                    }}
                    className="flex items-center gap-4 rounded-2xl border p-4"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-2xl">
                      🌉
                    </div>

                    <div>
                      <h3 className="font-bold">
                        FoodBridge
                      </h3>

                      <p className="text-sm text-[#6B7280]">
                        Matches nearby NGOs.
                      </p>
                    </div>
                  </motion.div>

                  <div className="flex justify-center text-4xl">
                    ↓
                  </div>

                  <motion.div
                    whileHover={{
                      scale: 1.03,
                    }}
                    className="flex items-center gap-4 rounded-2xl border p-4"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
                      ❤️
                    </div>

                    <div>
                      <h3 className="font-bold">
                        People in Need
                      </h3>

                      <p className="text-sm text-[#6B7280]">
                        Food reaches communities.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>

              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                }}
                className="absolute -bottom-8 -left-8 rounded-2xl bg-white p-4 shadow-xl dark:bg-[#1E293B]"
              >
                <p className="text-sm text-[#6B7280]">
                  Request accepted
                </p>

                <p className="font-bold">
                  Hope Foundation → 60 meals
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS */}

      {/* <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <motion.div
              whileHover={{
                y: -5,
              }}
              key={item.label}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]"
            >
              <h3 className="text-4xl font-bold text-[#2563EB]">
                {item.value}
              </h3>

              <p className="mt-2 text-[#6B7280]">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section> */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-4">
          <motion.div
            whileHover={{
              scale: 1.01,
            }}
            className="rounded-3xl bg-[#2563EB] p-12 text-center text-white"
          >
            <Users className="mx-auto h-12 w-12" />

            <h2 className="mt-6 text-4xl font-bold">
              Don't let good food go to waste
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
              Join FoodBridge today and help connect surplus food with people
              who need it.
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <Link
                to="/register"
                className="rounded-xl bg-white px-6 py-3 font-semibold text-[#2563EB]"
              >
                Get Started
              </Link>

              <Link
                to="/about"
                className="rounded-xl border border-white px-6 py-3 font-semibold"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="bg-white py-20 dark:bg-[#111827]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center">
            <h2 className="text-4xl font-bold">
              How FoodBridge Works
            </h2>

            <p className="mt-4 text-[#6B7280]">
              Four simple steps to reduce food waste.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <motion.div
                key={step.title}
                whileHover={{
                  y: -8,
                }}
                className="rounded-2xl border border-[#E5E7EB] p-6 dark:border-[#334155]"
              >
                <step.icon className="h-10 w-10 text-[#2563EB]" />

                <h3 className="mt-5 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-2 text-[#6B7280]">
                  {step.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center">
            <h2 className="text-4xl font-bold">
              Powerful Features
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <motion.div
                whileHover={{
                  scale: 1.03,
                }}
                key={feature.title}
                className="rounded-2xl border border-[#E5E7EB] bg-white p-8 dark:border-[#334155] dark:bg-[#1E293B]"
              >
                <feature.icon className="h-10 w-10 text-[#2563EB]" />

                <h3 className="mt-5 text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-2 text-[#6B7280]">
                  {feature.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROLES */}

      <section className="bg-white py-20 dark:bg-[#111827]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center">
            <h2 className="text-4xl font-bold">
              Built for Everyone
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {roles.map((role) => (
              <motion.div
                whileHover={{
                  y: -8,
                }}
                key={role.title}
                className="rounded-2xl border border-[#E5E7EB] p-8 dark:border-[#334155]"
              >
                <div className="text-5xl">
                  {role.icon}
                </div>

                <h3 className="mt-5 text-2xl font-bold">
                  {role.title}
                </h3>

                <p className="mt-3 text-[#6B7280]">
                  {role.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}

      
    </div>
  );
}