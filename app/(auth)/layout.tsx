import { Logo } from "@/components/logo";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="flex flex-1 flex-col items-center px-4 py-10 sm:justify-center sm:py-16">
      <Logo className="mb-8" />
      <div className="w-full max-w-sm">{children}</div>
    </main>
  );
}
