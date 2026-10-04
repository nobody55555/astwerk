import { createFileRoute } from "@tanstack/react-router";
import { Astwerk } from "@/components/astwerk";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <Astwerk />;
}
