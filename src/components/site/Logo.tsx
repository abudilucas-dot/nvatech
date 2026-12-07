import logo from "@/assets/nva-tech-logo.png.asset.json";
export function Logo({ className = "" }: { className?: string }) {
  return <img src={logo.url} alt="NVA Tech" width={440} height={152} className={`h-9 w-auto ${className}`} />;
}
