interface MetricCardProps {
  title: string;
  value: string | number;
}

export default function MetricCard({
  title,
  value,
}: MetricCardProps) {

  return (

    <div
      className="
      bg-white
      rounded-2xl
      shadow-md
      p-6
      border
      border-slate-200
      hover:shadow-lg
      transition
      "
    >

      <h3
        className="
        text-gray-500
        text-sm
        uppercase
        tracking-wide
        "
      >
        {title}
      </h3>

      <p
        className="
        text-4xl
        font-bold
        mt-3
        "
      >
        {value}
      </p>

    </div>

  );
}