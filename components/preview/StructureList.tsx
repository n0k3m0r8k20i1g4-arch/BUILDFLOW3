import type { PageSection } from "@/lib/generation/types";

export function StructureList({ sections }: { sections: PageSection[] }) {
  return (
    <div className="structure">
      <ol>
        {sections.map((section, index) => (
          <li key={section.id}>
            <span className="structure__index">{index + 1}</span>
            <span className="structure__label">{section.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
