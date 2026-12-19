import { NotFoundView } from "@/components/not-found-view";

// Used by notFound() in app pages (e.g. an unknown subject code), inside the app shell.
export default function AppNotFound() {
  return <NotFoundView homeHref="/subjects" homeLabel="Browse subjects" />;
}
