import { skillGroups } from "@/content/site";

export function SkillGrid() {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {skillGroups.map((group) => (
        <li key={group.title} className="border border-line bg-canvas-raised p-6">
          <h3 className="font-display text-2xl uppercase leading-none">{group.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{group.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li
                key={item}
                className="border border-line px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-muted"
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
