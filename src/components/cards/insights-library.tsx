"use client";

import { useFormik } from "formik";
import { useState } from "react";
import type { Article } from "@/types/content";
import { ArticleCard } from "./article-card";

const pageSize = 6;

export function InsightsLibrary({ articles }: { articles: Article[] }) {
  const [visible, setVisible] = useState(pageSize);
  const formik = useFormik({
    initialValues: { category: "", search: "" },
    onSubmit: async () => { setVisible(pageSize); },
  });
  const { category, search } = formik.values;
  const categories = Array.from(new Set(articles.map((article) => article.category))).sort();
  const query = search.trim().toLowerCase();
  const filtered = articles.filter((article) => (!category || article.category === category) &&
    `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(query));

  return (
    <>
      <form className="insight-controls" role="search" onSubmit={formik.handleSubmit} onChange={() => setVisible(pageSize)}>
        <div>
          <label htmlFor="insights-search">Search articles</label>
          <input {...formik.getFieldProps("search")} className="control" id="insights-search" type="search" />
        </div>
        <div>
          <label htmlFor="insights-category">Category</label>
          <select {...formik.getFieldProps("category")} className="control" id="insights-category">
            <option value="">All categories</option>
            {categories.map((value) => <option key={value}>{value}</option>)}
          </select>
        </div>
      </form>
      <p role="status" className="sr-only">{filtered.length} {filtered.length === 1 ? "article" : "articles"} found.</p>
      <div className="service-grid">{filtered.slice(0, visible).map((article) => <ArticleCard key={article.slug} article={article} />)}</div>
      {!filtered.length && <p>No articles match your search.</p>}
      {visible < filtered.length && <button className="button button--secondary insights-more" type="button" onClick={() => setVisible((count) => count + pageSize)}>Load More</button>}
    </>
  );
}
