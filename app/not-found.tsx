import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center bg-ice px-4 py-20">
      <div className="max-w-md text-center space-y-5">
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-dark block">
          404 Error
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy">
          Page Not Found
        </h1>
        <p className="text-sm text-charcoal/80 leading-relaxed">
          The page you requested could not be found. Return to the MD &amp; ASSOCIATE homepage to explore our services and partner details.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-white" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
