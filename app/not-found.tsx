import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-ivory px-4 py-20">
      <div className="max-w-md text-center space-y-6">
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold block">
          404 ERROR
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy">
          Page Not Found
        </h1>
        <p className="text-sm text-charcoal/70 leading-relaxed font-light">
          The requested page could not be located. Please verify the URL or return to our practice homepage.
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-navy text-ivory text-sm font-medium hover:bg-charcoal transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-gold" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
