import Link from "next/link";
import Image from "next/image";

export default function Logo({ variant = "light" }) {
  const isDark = variant === "dark";

  return (
    <Link href="/" className="flex items-center space-x-2">
      
      {/* Logo (option si tu veux swap image aussi plus tard) */}
      <Image
        src="/logo.webp"
        alt="Geotech Industries Logo"
        width={40}
        height={40}
        className="h-10 w-auto"
        priority
      />

      <span
        className={`hidden sm:block font-bold text-xl ${
          isDark ? "text-white" : "text-neutral-900"
        }`}
      >
        Geotech Industries
      </span>

      <span
        className={`sm:hidden font-bold text-lg ${
          isDark ? "text-white" : "text-neutral-900"
        }`}
      >
        Geotech
      </span>
    </Link>
  );
}