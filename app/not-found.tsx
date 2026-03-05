import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | Omulus.AI",
};

export default function NotFound() {
  return (
    <div className="pt-[72px] min-h-screen bg-white flex items-center justify-center">
      <div className="container-custom text-center py-20">
        <div className="text-8xl font-extrabold gradient-text mb-6">404</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Page not found
        </h1>
        <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have
          been moved or no longer exists.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary px-8 py-3.5">
            Back to Home
          </Link>
          <Link href="/#demo" className="btn-secondary px-8 py-3.5">
            Book a Demo
          </Link>
        </div>
      </div>
    </div>
  );
}
