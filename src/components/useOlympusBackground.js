import { useEffect } from "react";

// Gives <body> the events-page background while a themed page is on screen,
// and takes it off again when the visitor leaves (so the cream pages stay cream).
export function useOlympusBackground() {
  useEffect(() => {
    document.body.classList.add("olympus-bg");
    return () => document.body.classList.remove("olympus-bg");
  }, []);
}
