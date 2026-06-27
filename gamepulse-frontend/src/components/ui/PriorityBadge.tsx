interface Props {
  priority: string;
}

export default function PriorityBadge({
  priority,
}: Props) {

  const styles: Record<
    string,
    string
  > = {

    CRITICAL:
      "bg-red-100 text-red-700",

    HIGH:
      "bg-orange-100 text-orange-700",

    MEDIUM:
      "bg-blue-100 text-blue-700",

    LOW:
      "bg-green-100 text-green-700",
  };

  return (

    <span
      className={`
      px-3
      py-1
      rounded-full
      text-sm
      font-semibold
      ${styles[priority] ??
        "bg-gray-100 text-gray-700"}
      `}
    >

      {priority}

    </span>

  );
}