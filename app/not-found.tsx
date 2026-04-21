import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — PandaQA",
  description: "The page you're looking for doesn't exist.",
  robots: "noindex, nofollow",
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-6 py-24 text-center">
      <h1 className="text-5xl">404</h1>
      <p className="mt-3 text-ink-500">No panda here.</p>
      <a href="/" className="btn btn-primary mt-6">
        Back home
      </a>
    </div>
  );
}
