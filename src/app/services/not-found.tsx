import Link from "next/link";

export default function ServiceNotFound() {
  return (
    <div className="pt-32 pb-20 text-center px-5">
      <h1 className="font-display text-2xl font-semibold text-ink mb-4">
        Service not found
      </h1>
      <Link href="/services" className="text-accent-gold-dark hover:underline font-sans">
        ← Back to all services
      </Link>
    </div>
  );
}
