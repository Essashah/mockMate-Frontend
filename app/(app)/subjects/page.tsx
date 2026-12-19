import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { getSubjects } from "@/lib/data/syllabus";

export const metadata: Metadata = {
  title: "Subjects",
};

export default function SubjectsPage() {
  return (
    <>
      <PageHeader
        title="Subjects"
        description="Choose a subject to see its topics and the syllabus points examiners test."
      />
      <Suspense fallback={<SubjectListSkeleton />}>
        <SubjectList />
      </Suspense>
    </>
  );
}

async function SubjectList() {
  const subjects = await getSubjects();

  if (subjects.length === 0) {
    return (
      <EmptyState
        title="No subjects yet"
        description="Subjects will appear here once the syllabus has been added."
      />
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {subjects.map((subject) => (
        <li key={subject.id}>
          <Link
            href={`/subjects/${subject.code}`}
            className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            <Card className="flex h-full items-center gap-4 p-5 transition-colors group-hover:border-brand-600/40 group-hover:bg-brand-50/40">
              <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand-50 font-mono text-sm font-semibold text-brand-800 ring-1 ring-brand-100">
                {subject.code}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium tracking-wide text-slate-500 uppercase">
                  O Level
                </span>
                <span className="mt-0.5 block font-semibold text-slate-900">{subject.name}</span>
              </span>
              <svg
                viewBox="0 0 16 16"
                className="size-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-700"
                fill="none"
                aria-hidden="true"
              >
                <path d="m6 4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Card>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SubjectListSkeleton() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2" aria-hidden="true">
      {[0, 1].map((i) => (
        <li key={i}>
          <Card className="flex items-center gap-4 p-5">
            <div className="size-12 animate-pulse rounded-lg bg-slate-100" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-20 animate-pulse rounded bg-slate-100" />
              <div className="h-4 w-44 animate-pulse rounded bg-slate-200" />
            </div>
          </Card>
        </li>
      ))}
    </ul>
  );
}
