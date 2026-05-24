import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-base font-semibold tracking-tight">
          {/* AI: replace with the client brand wordmark */}
          Brand
        </Link>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          {/* AI: replace nav items to match the brief */}
          <Link href="#features" className="hover:text-foreground">
            기능
          </Link>
          <Link href="#pricing" className="hover:text-foreground">
            가격
          </Link>
          <Link href="#contact" className="hover:text-foreground">
            문의
          </Link>
        </nav>
      </div>
    </header>
  );
}
