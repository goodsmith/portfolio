import "./style.css";
import "./tailwind.css";

import { PropsWithChildren } from "react";

import logoUrl from "../assets/logo.png";

export default function LayoutDefault({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-screen m-auto">
      <Header>
        <Logo />
      </Header>
      <Content>{children}</Content>
    </div>
  );
}
function Header({ children }: PropsWithChildren) {
  return (
    <header className="sticky top-0 z-50 flex h-[var(--header-height)] w-full items-center border-b bg-card">
      <div className="flex w-full items-center justify-between gap-2 px-4">
        {children}
      </div>
    </header>
  );
}

function Content({ children }: { children: React.ReactNode }) {
  return (
    <div id="page-container">
      <div id="page-content" className="p-5 pb-12 min-h-screen">
        {children}
      </div>
    </div>
  );
}

function Logo() {
  return (
    <a href="/">
      <img src={logoUrl} height={64} width={64} alt="logo" />
    </a>
  );
}
