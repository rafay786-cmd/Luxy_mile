"use client";

import { useFormik } from "formik";
import { CaseStudyCard } from "./case-study-card";
import type { CaseStudy } from "@/types/content";

export function CaseStudyLibrary({ studies }: { studies: CaseStudy[] }) {
  const formik = useFormik({
    initialValues: { industry: "" },
    onSubmit: async () => {
      // The business type filter is applied as soon as its value changes.
    },
  });
  const { industry } = formik.values;
  const industries = Array.from(new Set(studies.map((study) => study.industry))).sort();
  const filtered = studies.filter((study) => !industry || study.industry === industry);
  return (
    <>
      {industries.length > 1 && studies.length >= 4 && (
        <div className="insight-controls">
          <div>
            <label htmlFor="study-industry">Business type</label>
            <select {...formik.getFieldProps("industry")} className="control" id="study-industry">
              <option value="">All business types</option>
              {industries.map((value) => <option key={value}>{value}</option>)}
            </select>
          </div>
        </div>
      )}
      <div className="service-grid">{filtered.map((study) => <CaseStudyCard key={study.slug} study={study} />)}</div>
    </>
  );
}
