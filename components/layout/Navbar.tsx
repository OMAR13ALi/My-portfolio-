import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileNav } from "@/components/layout/MobileNav";

export function Navbar() {
  return (
    <header className="site-header">
      <div className="navbar">
        <a className="monogram" href="#home" aria-label="Omar Ali, home">
          OA
        </a>
        <DesktopNav />
        <MobileNav />
      </div>
    </header>
  );
}
