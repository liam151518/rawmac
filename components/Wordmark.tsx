import Image from "next/image";

export function Wordmark({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/logo.png"
      alt="Rawmac Import and Distribution"
      width={640}
      height={85}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      className={`h-7 w-auto max-w-[min(15.5rem,58vw)] object-contain object-left mix-blend-screen sm:h-8 sm:max-w-none lg:h-9 ${className}`}
    />
  );
}
