"use client";

import type { IntelligenceFormData } from "@/types/intelligence/form";

interface Props {
  formData: IntelligenceFormData;
  setFormData: React.Dispatch<React.SetStateAction<IntelligenceFormData>>;
}

export default function IntelligenceForm({
  formData,
  setFormData,
}: Props) {

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {

    const {
      name,
      value,
    } = e.target;

    setFormData({
      ...formData,
      [name]:
        e.target.type === "number"
          ? Number(value)
          : value,
    });
  };

  return (

    <div className="bg-white rounded-2xl shadow-md p-8">

      <h2 className="text-3xl font-bold mb-8">
        Player Telemetry
      </h2>

      {/* PLAYER PROFILE */}

      <div className="mb-10">

        <h3 className="text-xl font-semibold mb-4">
          Player Profile
        </h3>

        <div className="grid grid-cols-2 gap-4">

          <div>
            <label className="block text-sm font-semibold mb-2">
              Region
            </label>

            <select
              name="region"
              value={formData.region}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            >
              <option value="APAC">APAC</option>
              <option value="EU">EU</option>
              <option value="LATAM">LATAM</option>
              <option value="MEA">MEA</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Player Type
            </label>

            <select
              name="player_type"
              value={formData.player_type}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            >
              <option value="Competitive">
                Competitive
              </option>

              <option value="Hardcore">
                Hardcore
              </option>

              <option value="Social">
                Social
              </option>

              <option value="Returning">
                Returning
              </option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Age Group
            </label>

            <select
              name="age_group"
              value={formData.age_group}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            >
              <option value="18-24">18-24</option>
              <option value="25-34">25-34</option>
              <option value="35-44">35-44</option>
              <option value="45+">45+</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Device Tier
            </label>

            <select
              name="device_tier"
              value={formData.device_tier}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            >
              <option value="High">High</option>
              <option value="Mid">Mid</option>
              <option value="Low">Low</option>
            </select>
          </div>

        </div>

      </div>

      {/* GAMEPLAY METRICS */}

      <div className="mb-10">

        <h3 className="text-xl font-semibold mb-4">
          Gameplay Metrics
        </h3>

        <div className="grid grid-cols-2 gap-4">

          <div>
            <label className="block text-sm font-semibold mb-2">
              Skill Rating
            </label>

            <input
              type="number"
              name="skill_rating"
              value={formData.skill_rating}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Session Duration
            </label>

            <input
              type="number"
              name="avg_session_duration"
              value={formData.avg_session_duration}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Matches Per Session
            </label>

            <input
              type="number"
              name="avg_matches_per_session"
              value={formData.avg_matches_per_session}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Total Sessions
            </label>

            <input
              type="number"
              name="total_sessions"
              value={formData.total_sessions}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Account Age (Days)
            </label>

            <input
              type="number"
              name="account_age_days"
              value={formData.account_age_days}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

        </div>

      </div>

      {/* COMBAT METRICS */}

      <div className="mb-10">

        <h3 className="text-xl font-semibold mb-4">
          Combat Metrics
        </h3>

        <div className="grid grid-cols-3 gap-4">

          <div>
            <label className="block text-sm font-semibold mb-2">
              Average Kills
            </label>

            <input
              type="number"
              name="avg_kills"
              value={formData.avg_kills}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Average Deaths
            </label>

            <input
              type="number"
              name="avg_deaths"
              value={formData.avg_deaths}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Average Assists
            </label>

            <input
              type="number"
              name="avg_assists"
              value={formData.avg_assists}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

        </div>

      </div>

      {/* PERFORMANCE METRICS */}

      <div className="mb-10">

        <h3 className="text-xl font-semibold mb-4">
          Performance Metrics
        </h3>

        <div className="grid grid-cols-3 gap-4">

          <div>
            <label className="block text-sm font-semibold mb-2">
              Win Rate
            </label>

            <input
              type="number"
              step="0.01"
              name="win_rate"
              value={formData.win_rate}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              FPS
            </label>

            <input
              type="number"
              name="avg_fps"
              value={formData.avg_fps}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Ping
            </label>

            <input
              type="number"
              name="avg_ping"
              value={formData.avg_ping}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

        </div>

      </div>

      {/* SOCIAL METRICS */}

      <div>

        <h3 className="text-xl font-semibold mb-4">
          Social Metrics
        </h3>

        <div className="grid grid-cols-3 gap-4">

          <div>
            <label className="block text-sm font-semibold mb-2">
              Friends Online
            </label>

            <input
              type="number"
              name="avg_friends_online"
              value={formData.avg_friends_online}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Party Matches
            </label>

            <input
              type="number"
              name="avg_party_matches"
              value={formData.avg_party_matches}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Guild Activity
            </label>

            <input
              type="number"
              name="avg_guild_activity"
              value={formData.avg_guild_activity}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

        </div>

      </div>

    </div>

  );
}