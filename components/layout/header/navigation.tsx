import { NavigationLink } from "@/components/layout/navigation-link";

// Same addresses as the footer, in layout/footer.tsx
const navigation = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Work", href: "/#work" },
  { name: "Blog", href: "/blog" },
];

export function HeaderNavigation() {
  return (
    <nav aria-label="Main navigation" className="flex items-center gap-2 min-[375px]:gap-3 min-[390px]:gap-5 min-[400px]:gap-6">
      {navigation.map((item) => (
        <NavigationLink
          key={item.name}
          href={item.href}
          className="font-sans text-sm font-medium tracking-wide text-foreground transition-opacity duration-200 hover:opacity-100 opacity-75"
        >
          {item.name}
        </NavigationLink>
      ))}
    </nav>
  );
}