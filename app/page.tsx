import { GitHubGraph } from "@/components/sections/github-graph";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills"
import { Experience } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
import { Blog } from "@/components/sections/blog"
import { Newsletter } from "@/components/sections/newsletter"

export default function Home() {
  return (
    <main>
      <Hero />
      <GitHubGraph />
      <Skills/>
      <Experience/>
      <Projects/>
      <Blog/>
      <Newsletter/>
    </main>
  );
}