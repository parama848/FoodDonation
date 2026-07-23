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