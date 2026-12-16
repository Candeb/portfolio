import { skillGroups } from "@/content/site";

export function SkillGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((group) => (
        <li key={group.title} className="rounded-3xl border border-line bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1">
          <h3 className="font-display text-xl font-semibold tracking-tight">{group.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{group.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li
                key={item}
                className="rounded-full bg-canvas px-3 py-1 text-sm text-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
