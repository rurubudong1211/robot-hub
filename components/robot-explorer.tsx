"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { RobotCard } from "@/components/robot-card";
import { categoryName } from "@/lib/content";
import { dict } from "@/lib/i18n";
import type { Category, Locale, Robot } from "@/lib/types";

export function RobotExplorer({ robots, categories, locale }: { robots: Robot[]; categories: Category[]; locale: Locale }) {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const t = dict(locale);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("category");
    if (requested && categories.some((category) => category.id === requested)) setCategoryId(requested);
  }, [categories]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase(locale === "zh" ? "zh-CN" : "en");
    return robots.filter((robot) => {
      const categoryMatch = categoryId === "all" || robot.categoryId === categoryId;
      const haystack = [robot.brand, robot.model, robot.nameEn, robot.nameZh, robot.summaryEn, robot.summaryZh]
        .join(" ")
        .toLocaleLowerCase(locale === "zh" ? "zh-CN" : "en");
      return categoryMatch && (!needle || haystack.includes(needle));
    });
  }, [robots, categoryId, query, locale]);

  return (
    <div>
      <div className="catalog-tools">
        <label className="search-control">
          <Search size={19} aria-hidden="true" />
          <span className="sr-only">{t.search}</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} />
        </label>
        <label>
          <span className="sr-only">{t.categories}</span>
          <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
            <option value="all">{t.allCategories}</option>
            {categories.map((category) => <option key={category.id} value={category.id}>{categoryName(category, locale)}</option>)}
          </select>
        </label>
        <span className="result-count">{filtered.length} {locale === "zh" ? "款" : filtered.length === 1 ? "robot" : "robots"}</span>
      </div>
      {filtered.length ? <div className="robot-grid">{filtered.map((robot) => <RobotCard key={robot.id} robot={robot} category={categories.find((item) => item.id === robot.categoryId)} locale={locale} />)}</div> : <div className="empty-state">{t.noResults}</div>}
    </div>
  );
}
