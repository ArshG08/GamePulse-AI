"use client";

import {
  useEffect,
  useState
} from "react";

import api from "@/services/api";

import Sidebar from "@/components/layout/Sidebar";

import MetricCard from "@/components/dashboard/MetricCard";

import SegmentChart from "@/components/dashboard/SegmentChart";

import ReasonChart from "@/components/dashboard/ReasonChart";

import PriorityChart from "@/components/dashboard/PriorityChart";

import PredictionTable from "@/components/dashboard/PredictionTable";

import {
  DashboardData
} from "@/types/dashboard";

import {
  Prediction
} from "@/types/prediction";

export default function DashboardPage() {

  const [data, setData] =
    useState<DashboardData | null>(
      null
    );

  const [predictions, setPredictions] =
    useState<Prediction[]>([]);

  useEffect(() => {

    api
      .get(
        "/analytics/dashboard"
      )

      .then(
        (response) => {

          setData(
            response.data
          );

        }
      )

      .catch(
        (error) => {

          console.error(
            error
          );

        }
      );

    api
      .get(
        "/predictions"
      )

      .then(
        (response) => {

          setPredictions(
            response.data
          );

        }
      )

      .catch(
        (error) => {

          console.error(
            error
          );

        }
      );

  }, []);

  if (!data) {

    return (

      <div className="flex items-center justify-center min-h-screen">

        Loading Dashboard...

      </div>

    );

  }

  const segmentData =
    Object.entries(
      data.segments
    ).map(
      ([key, value]) => ({
        name: key,
        value
      })
    );

  const reasonData =
    Object.entries(
      data.reasons
    ).map(
      ([key, value]) => ({
        name: key,
        value
      })
    );

  const priorityData =
    Object.entries(
      data.priorities
    ).map(
      ([key, value]) => ({
        name: key,
        value
      })
    );

  return (

    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <main className="flex-1 p-10">

        <h1 className="text-4xl font-bold mb-8">

          Executive Dashboard

        </h1>

        {/* KPI CARDS */}

        <div className="grid grid-cols-3 gap-6 mb-10">

          <MetricCard
            title="Total Predictions"
            value={
              data.summary
                .total_predictions
            }
          />

          <MetricCard
            title="Critical Players"
            value={
              data.summary
                .critical_players
            }
          />

          <MetricCard
            title="Average Retention"
            value={`${data.summary.average_retention}%`}
          />

        </div>

        {/* TOP CHARTS */}

        <div className="grid grid-cols-2 gap-8 mb-8">

          <SegmentChart
            data={segmentData}
          />

          <ReasonChart
            data={reasonData}
          />

        </div>

        {/* PRIORITY CHART */}

        <div className="mb-10">

          <PriorityChart
            data={priorityData}
          />

        </div>

        {/* RECENT PREDICTIONS */}

        <PredictionTable
          data={predictions}
        />

      </main>

    </div>

  );
}