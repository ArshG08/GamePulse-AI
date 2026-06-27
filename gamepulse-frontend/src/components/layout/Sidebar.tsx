import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">

      <h1
  className="
  text-3xl
  font-bold
  mb-10
  text-cyan-400
  "
>
  GamePulse AI
</h1>

      <nav className="space-y-4">

        <Link
  href="/dashboard"
  className="
  block
  p-3
  rounded-lg
  hover:bg-slate-800
  transition
  "
>
  Dashboard
</Link>

<Link
  href="/analytics"
  className="
  block
  p-3
  rounded-lg
  hover:bg-slate-800
  transition
  "
>
  Analytics
</Link>

<Link
  href="/predictions"
  className="
  block
  p-3
  rounded-lg
  hover:bg-slate-800
  transition
  "
>
  Predictions
</Link>

<Link
  href="/intelligence"
  className="
  block
  p-3
  rounded-lg
  hover:bg-slate-800
  transition
  "
>
  Intelligence Center
</Link>

      </nav>

    </aside>
  );
}