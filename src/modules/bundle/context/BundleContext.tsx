import { createContext, useContext, useState, type ReactNode } from "react";
import { summarize, type Configuration } from "../utils/calculations";
import { loadBundle, saveBundle } from "../utils/persistence";

function useBuilder() {
  const [config, setConfig] = useState(loadBundle);
  const [status, setStatus] = useState<"idle" | "saved" | "failed">("idle");
  function update(change: (previous: Configuration) => Configuration) {
    setConfig(change);
    setStatus("idle");
  }
  function save() {
    setStatus(saveBundle(config) ? "saved" : "failed");
  }
  return { config, update, summary: summarize(config), save, status };
}

const BundleContext = createContext<ReturnType<typeof useBuilder> | null>(null);

export function BundleProvider({ children }: { children: ReactNode }) {
  return (
    <BundleContext.Provider value={useBuilder()}>
      {children}
    </BundleContext.Provider>
  );
}

export function useBundle() {
  const value = useContext(BundleContext);
  if (!value) throw new Error("BundleProvider is missing");
  return value;
}
