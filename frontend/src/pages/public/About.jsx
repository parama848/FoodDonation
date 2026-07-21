export default function About() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC] sm:text-5xl">About FoodBridge</h1>
      <p className="mt-4 text-lg text-[#6B7280] dark:text-[#94A3B8]">
        We're building the fastest, most reliable pipeline between surplus food and the people who need it. Every day, tonnes of edible food go to landfill while millions go hungry. FoodBridge closes that gap.
      </p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#334155] dark:bg-[#1E293B]">
          <h2 className="text-lg font-semibold text-[#111827] dark:text-[#F8FAFC]">Our mission</h2>
          <p className="mt-2 text-sm text-[#6B7280] dark:text-[#94A3B8]">Zero edible food waste, powered by real-time logistics and radical transparency.</p>
        </div>
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#334155] dark:bg-[#1E293B]">
          <h2 className="text-lg font-semibold text-[#111827] dark:text-[#F8FAFC]">Our vision</h2>
          <p className="mt-2 text-sm text-[#6B7280] dark:text-[#94A3B8]">A world where surplus food reaches a person before it reaches a bin.</p>
        </div>
      </div>
    </section>
  );
}