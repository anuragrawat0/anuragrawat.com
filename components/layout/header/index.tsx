"use client";
import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useState } from "react";
import { SearchDialog } from "@/components/layout/search-dialog";
import { playToggleSound } from "@/components/sections/experience/toggle-sound";
import type { SearchEntry } from "@/lib/search";
import { HeaderNavigation } from "./navigation";
import { SearchTrigger } from "./search-trigger";
import { SoundToggle } from "./sound-toggle";
import { ThemeToggle } from "./theme-toggle";

export function Header({ searchEntries }: { searchEntries: SearchEntry[] }) {
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);

  function openSearch() {
    if (searchOpen) return;
    playToggleSound("tick");
    setSearchOpen(true);
  }

  function navigate(href: string) {
    if (href.startsWith("http")) {
      window.open(href, "_blank", "noopener,noreferrer");
    } else if (href.startsWith("mailto:")) {
      window.location.assign(href);
    } else {
      const { pathname, hash } = new URL(href, window.location.href);
      const isCurrentUrl =
        pathname === window.location.pathname && hash === window.location.hash;

      if (!isCurrentUrl) {
        router.push(href);
      } else if (hash) {
        // The router does not scroll again when the address stays the same
        document.getElementById(hash.slice(1))?.scrollIntoView();
      } else {
        window.scrollTo({ top: 0 });
      }
    }
  }

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const isShortcut =
      (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";

    if (isShortcut) {
      event.preventDefault();
      openSearch();
    }
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => handleKeyDown(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  return (
    <>
      <header className="relative h-15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 border-y border-line"
        />

        <div className="flex h-full items-center justify-between px-4">
          <HeaderNavigation />

          <div className="flex items-center">
            <SearchTrigger onClick={openSearch} />

            <div
              aria-hidden="true"
              className="ml-3 mr-1 h-5 w-px self-center bg-border max-[359px]:hidden"
            />

            <SoundToggle />

            <div
              aria-hidden="true"
              className="mx-1 h-5 w-px self-center bg-border max-[359px]:hidden"
            />

            <ThemeToggle />
          </div>
        </div>
      </header>

      <SearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        entries={searchEntries}
        onNavigate={navigate}
      />
    </>
  );
}
