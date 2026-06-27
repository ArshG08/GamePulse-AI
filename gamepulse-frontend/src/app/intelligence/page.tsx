"use client";

import { useState } from "react";

import Sidebar from "@/components/layout/Sidebar";

import IntelligenceForm from "@/components/intelligence/IntelligenceForm";

import ResultCard from "@/components/intelligence/ResultCard";

import api from "@/services/api";

import {
  IntelligenceResponse,
} from "@/types/intelligence/intelligence";

import {
  IntelligenceFormData,
} from "@/types/intelligence/form";

export default function IntelligencePage() {

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState<IntelligenceResponse | null>(
      null
    );

  const [formData, setFormData] =
    useState<IntelligenceFormData>({
      region: "APAC",
      age_group: "18-24",
      device_tier: "High",
      player_type: "Competitive",

      skill_rating: 1500,
      avg_session_duration: 120,
      avg_matches_per_session: 5,
      total_sessions: 50,

      avg_kills: 10,
      avg_deaths: 5,
      avg_assists: 8,

      win_rate: 0.55,

      avg_fps: 90,
      avg_ping: 40,
      avg_crashes: 0,
      account_age_days: 365,

      avg_friends_online: 10,
      avg_party_matches: 3,
      avg_guild_activity: 50,
    });

  const handleSubmit = async () => {

    try {

      setLoading(true);

      const response =
        await api.post(
          "/predict/intelligence",
          formData
        );

      setResult(
        response.data
      );

    } catch (error) {

      console.error(error);

      alert(
        "Prediction failed. Check backend."
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <main className="flex-1 p-10">

        <h1 className="text-4xl font-bold text-black mb-8">
          Intelligence Center
        </h1>

        <IntelligenceForm
          formData={formData}
          setFormData={setFormData}
        />

        <div className="mt-8 flex justify-center">

  <button
    onClick={handleSubmit}
    disabled={loading}
    className="
      px-10
      py-4
      rounded-xl
      font-bold
      text-lg
      text-slate-900
      bg-cyan-400
      hover:bg-cyan-300
      transition-all
      duration-300
      shadow-lg
      hover:shadow-xl
      disabled:bg-gray-300
      disabled:text-gray-600
      disabled:cursor-not-allowed
    "
  >
    {loading
      ? "Generating Intelligence..."
      : "Generate Intelligence"}
  </button>

</div>

        {
          result && (

            <div className="mt-8">

              <ResultCard
                result={result}
              />

            </div>

          )
        }

      </main>

    </div>

  );
}