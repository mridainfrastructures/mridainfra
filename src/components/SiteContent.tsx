"use client";
import { createContext, useContext } from "react";
import type { Content } from "@/lib/admin-store";

const Context = createContext<Content | null>(null);
export function SiteContent({
  value,
  children,
}: {
  value: Content;
  children: React.ReactNode;
}) {
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useSiteContent() {
  const value = useContext(Context);
  if (!value) throw Error("Missing site content");
  return value;
}
