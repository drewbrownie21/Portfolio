function Skills() {
  return (
    <section className="flex-1 w-full bg-blue-100 text-blue-900 rounded-2xl shadow-md p-6 overflow-hidden">
      <h1 className="font-bold text-xl text-center border-b-2 border-blue-300 pb-2">
        Skills & Technologies
      </h1>
      <p className="leading-relaxed">
      Languages: TypeScript, JavaScript, HTML5, CSS3, Python, Kotlin <br />
      Frontend: React, Next.js, Tailwind CSS, Responsive Design, Accessibility (WCAG) <br />
      State & Data: React Query (TanStack Query), Redux/Zustand, REST APIs, GraphQL <br />
      Testing: Jest, React Testing Library, Cypress, Playwright, Karate <br />
      Tooling & Build: Vite, Webpack, ESLint, Prettier, npm/pnpm <br />
      CI/CD & DevOps: GitHub Actions, Docker, Git <br />
      </p>
    </section>
  );
}

export default Skills;
