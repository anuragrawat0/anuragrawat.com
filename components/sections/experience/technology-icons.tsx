import type { IconType } from "react-icons";
import {
  SiDocker,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiStripe,
  SiTypescript,
} from "react-icons/si";

export const technologyIcons = {
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  NestJS: SiNestjs,
  PostgreSQL: SiPostgresql,
  Docker: SiDocker,
  Stripe: SiStripe,
} satisfies Record<string, IconType>;

export type TechnologyName = keyof typeof technologyIcons;
