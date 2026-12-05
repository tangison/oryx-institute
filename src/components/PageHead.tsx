"use client";

import { Fragment } from "react";
import { AppLink } from "../context/RouterContext";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeadProps {
  title: string;
  standfirst?: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
}

export function PageHead({
  title,
  standfirst,
  breadcrumbs,
  children,
}: PageHeadProps) {
  return (
    <section className="page-head">
      <div className="shell">
        <div className="page-head__inner">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="breadcrumbs">
              {breadcrumbs.map((crumb, idx) => (
                <Fragment key={crumb.label}>
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <AppLink href={crumb.href}>{crumb.label}</AppLink>
                  ) : (
                    <span className="breadcrumb-current" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </Fragment>
              ))}
            </nav>
          )}
          <h1 className="h-display max-w-4xl">{title}</h1>
          {standfirst && (
            <p className="body-lg measure mt-5 text-[var(--ink)]">{standfirst}</p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
