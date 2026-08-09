import Counter from "@/components/ui/counter";

const stats = [
  { target: 10, suffix: "+", label: "Active Members" },
  { target: 4, suffix: "", label: "Departments" },
  { target: 2, suffix: "+", label: "Projects Built" },
  { target: 1, suffix: "", label: "Years Running" },
];

export default function Stats() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 rounded-3xl border border-border bg-surface px-8 py-12 sm:grid-cols-4">
          {stats.map((s) => (
            <Counter key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
