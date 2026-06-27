"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/layout/Sidebar";

import PredictionHistoryTable from "@/components/dashboard/PredictionHistoryTable";

import { getPredictions } from "@/services/predictions";

export default function PredictionsPage() {

  const [predictions, setPredictions] =
    useState<any[]>([]);

  useEffect(() => {

    const fetchData = async () => {

      try {

        const data =
          await getPredictions();

        setPredictions(data);

      } catch (error) {

        console.error(error);

      }

    };

    fetchData();

  }, []);

  return (

    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <main className="flex-1 p-10">

        <h1 className="text-4xl font-bold mb-8">
          Prediction Management
        </h1>

        <PredictionHistoryTable
          predictions={predictions}
        />

      </main>

    </div>

  );
}