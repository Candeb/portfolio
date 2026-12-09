import { useEffect } from "react";
import { profile } from "@/content/site";

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} · ${profile.name}`
      : `${profile.name} · Desarrolladora full stack`;
  }, [title]);
}
