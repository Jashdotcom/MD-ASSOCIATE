import React from "react";

export default function PageSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading page content"
      className="bg-ice min-h-[60vh] animate-pulse"
    >
      <div className="py-14 sm:py-20 bg-white border-b border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="h-3 w-28 rounded bg-ice-dark" />
          <div className="h-10 sm:h-12 w-full max-w-xl rounded bg-ice-dark" />
          <div className="h-5 w-full max-w-2xl rounded bg-ice" />
        </div>
      </div>

      <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-48 rounded-md bg-white border border-borderLight p-6 space-y-4"
            >
              <div className="h-9 w-9 rounded bg-ice-dark" />
              <div className="h-6 w-2/3 rounded bg-ice-dark" />
              <div className="h-4 w-full rounded bg-ice" />
              <div className="h-4 w-5/6 rounded bg-ice" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
