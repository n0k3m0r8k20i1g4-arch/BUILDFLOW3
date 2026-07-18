"use client";

import { useMemo, useState } from "react";
import { GalleryTabs } from "./GalleryTabs";
import { FilterChips } from "./FilterChips";
import { SearchBox } from "./SearchBox";
import { TemplateCard } from "./TemplateCard";
import { EmptyState } from "./EmptyState";
import { templates } from "@/lib/data/templates";
import type { Category } from "@/types";

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return templates.filter((tpl) => {
      const matchesCategory = activeCategory === "all" || tpl.categories.includes(activeCategory);
      const matchesQuery = q === "" || tpl.title.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  function handleReset() {
    setActiveCategory("all");
    setQuery("");
  }

  return (
    <section className="gallery">
      <GalleryTabs />
      <div className="gallery__controls">
        <FilterChips active={activeCategory} onChange={setActiveCategory} />
        <SearchBox value={query} onChange={setQuery} />
      </div>
      <div className="grid">
        {filtered.length === 0 ? (
          <EmptyState onReset={handleReset} />
        ) : (
          filtered.map((tpl) => <TemplateCard key={tpl.id} template={tpl} />)
        )}
      </div>
    </section>
  );
}
