import Link from "next/link";

export function Logo({ size = 22 }: { size?: number }) {
  return (
    <Link href="/" aria-label="Hard to Market home" className="logo" style={{ fontSize: size }}>
      <span className="logo-bar">Hard</span> to Market
    </Link>
  );
}
