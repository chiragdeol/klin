import type { ReactNode } from "react";
import { ShopHeader } from "@/components/shop-header";

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ShopHeader />
      {children}
    </>
  );
}
