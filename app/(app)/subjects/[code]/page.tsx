import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { EmptyState } from "@/components/empty-state";
import { Card } from "@/components/ui/card";
import type { Topic } from "@/lib/api/types";
import { getSubjectTopics } from "@/lib/data/syllabus";

export async function generateMetadata({ params }: PageProps<"/subjects/[code]">): Promise<Metadata> {
  const { code } = await params;
  const data = await getSubjectTopics(code);
  return { title: data ? `${data.subject.name} (${data.subject.code})` : "Subject not found" };
}

export default function SubjectTopicsPage({ params }: PageProps<"/subjects/[code]">) {
  return (
    <>
      <Link
        href="/subjects"
        className="mb-4 inline-flex items-center gap-1 rounded-md text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
      >
        <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
          <path d="m10 4-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        All subjects
      </Link>
      <Suspense fallback={<TopicsSkeleton />}>
        <SubjectTopics params={params} />
      </Suspense>
    </>
  );
}

async function SubjectTopics({ params }: Pick<PageProps<"/subjects/[code]">, "params">) {
  const { code } = await params;
  const data = await getSubjectTopics(code);
  if (!data) {
    notFound();
  }

  const { subject, topics } = data;
  const pointCount = topics.reduce((total, topic) => total + topic.syllabusPoints.length, 0);

  return (
    <>
      <div className="mb-6 sm:mb-8">
        <p className="text-xs font-medium tracking-wide text-brand-700 uppercase">O Level · {subject.code}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{subject.name}</h1>
        <p className="mt-2 text-slate-600">
          {plural(topics.length, "topic")} · {plural(pointCount, "syllabus point")}
        </p>
      </div>

      {topics.length === 0 ? (
        <EmptyState
          title="No topics yet"
          description="This subject's syllabus hasn't been added yet. Check back soon."
        />
      ) : (
        <Card className="divide-y divide-slate-100 overflow-hidden">
          {topics.map((topic) => (
            <TopicItem key={topic.id} topic={topic} />
          ))}
        </Card>
      )}
    </>
  );
}

// Native <details> is keyboard and screen-reader accessible and needs no client JavaScript.
function TopicItem({ topic }: { topic: Topic }) {
  return (
    <details className="group">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-4 hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-600 sm:px-5 [&::-webkit-details-marker]:hidden">
        <span className="grid h-7 min-w-7 shrink-0 place-items-center rounded-md bg-slate-100 px-1.5 font-mono text-xs font-semibold text-slate-700">
          {topic.code}
        </span>
        <span className="min-w-0 flex-1 font-medium text-slate-900">{topic.name}</span>
        <span className="hidden shrink-0 text-sm text-slate-500 sm:inline">
          {plural(topic.syllabusPoints.length, "point")}
        </span>
        <svg
          viewBox="0 0 16 16"
          className="size-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
          fill="none"
          aria-hidden="true"
        >
          <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>

      <div className="px-4 pb-4 sm:px-5">
        {topic.syllabusPoints.length === 0 ? (
          <p className="pl-10 text-sm text-slate-500">No syllabus points added yet.</p>
        ) : (
          <ol className="space-y-2.5 border-l-2 border-brand-100 pl-4 sm:ml-3">
            {topic.syllabusPoints.map((point) => (
              <li key={point.id} className="flex gap-3 text-sm leading-relaxed">
                <span className="shrink-0 font-mono text-xs leading-6 text-slate-500">{point.code}</span>
                <span className="text-slate-700">{point.statement}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </details>
  );
}

function plural(count: number, noun: string) {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

function TopicsSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="mb-6 space-y-2 sm:mb-8">
        <div className="h-3 w-24 animate-pulse rounded bg-slate-100" />
        <div className="h-8 w-56 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-40 animate-pulse rounded bg-slate-100" />
      </div>
      <Card className="divide-y divide-slate-100">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex items-center gap-3 px-4 py-4 sm:px-5">
            <div className="size-7 animate-pulse rounded-md bg-slate-100" />
            <div className="h-4 flex-1 animate-pulse rounded bg-slate-100" />
          </div>
        ))}
      </Card>
    </div>
  );
}
