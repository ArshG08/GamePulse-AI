"use client";

import Sidebar from "@/components/layout/Sidebar";

export default function AnalyticsPage() {
  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <main className="flex-1 p-10">

        <h1 className="text-4xl font-bold text-black mb-8">
          Analytics
        </h1>

        <div className="grid grid-cols-2 gap-8">

          <div className="bg-white rounded-2xl shadow-md p-8">

            <h2 className="text-xl font-bold mb-4">
              Segment Analytics
            </h2>

            <p className="text-gray-600">
              Segment distribution and player behavior insights
              will be displayed here.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-md p-8">

            <h2 className="text-xl font-bold mb-4">
              Churn Analytics
            </h2>

            <p className="text-gray-600">
              Churn reasons and retention trends
              will be displayed here.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-md p-8">

            <h2 className="text-xl font-bold mb-4">
              Recommendation Analytics
            </h2>

            <p className="text-gray-600">
              Recommendation effectiveness metrics
              will be displayed here.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-md p-8">

            <h2 className="text-xl font-bold mb-4">
              Priority Analytics
            </h2>

            <p className="text-gray-600">
              Priority distribution and critical player tracking
              will be displayed here.
            </p>

          </div>

        </div>

      </main>

    </div>
  );
}