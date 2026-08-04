import { Activity } from "lucide-react";
import { statistics } from "./statisticsData";
import MetricCard from "./MetricCard";

export default function Dashboard() {
  return (
    <div
      className="
        overflow-hidden
        rounded-[32px]
        border
        border-slate-200
        bg-white
        shadow-xl
      "
    >
      {/* Dashboard Header */}

      <div
        className="
          flex
          items-center
          justify-between
          border-b
          border-slate-200
          px-8
          py-5
        "
      >
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
            Business Analytics
          </p>

          <h3 className="mt-2 text-xl font-bold text-slate-900">
            Delta Performance Dashboard
          </h3>
        </div>

        <div
          className="
            flex
            items-center
            gap-2
            rounded-full
            border
            border-emerald-200
            bg-emerald-50
            px-4
            py-2
            text-sm
            font-medium
            text-emerald-700
          "
        >
          <Activity size={16} />

          Live
        </div>
      </div>

      {/* Metrics */}

      <div
        className="
          grid
          gap-6
          p-8

          lg:grid-cols-2
        "
      >
        {statistics.map((item) => (
          <MetricCard
            key={item.id}
            {...item}
          />
        ))}
      </div>
    </div>
  );
}