const skills = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python"] },
  { label: "Frontend", items: ["React", "Tailwind CSS", "Accessibility (WCAG)"] },
  { label: "State & Data", items: ["React Query", "REST APIs", "GraphQL"] },
  { label: "Testing", items: ["Jest", "React Testing Library", "Cypress", "Playwright"] },
  { label: "Tooling", items: ["Vite", "GitHub Actions", "Docker"] },
];

function Skills() {
  return (
    <section className="flex-1 w-full bg-blue-100 text-blue-900 rounded-2xl shadow-md p-6 overflow-hidden">
      <h2 className="font-bold text-xl text-center border-b-2 border-blue-300 pb-2 mb-3">
        Skills & Technologies
      </h2>
      <dl className="space-y-2">
        {skills.map(({ label, items }) => (
          <div key={label}>
            <dt className="font-semibold">{label}</dt>
            <dd>{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Skills;