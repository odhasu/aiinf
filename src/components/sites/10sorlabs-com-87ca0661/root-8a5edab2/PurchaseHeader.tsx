"use client";

import { useEffect, useState } from "react";

import { HeaderCart } from "./HeaderCart";

export function PurchaseHeader() {
  const [hasProduct, setHasProduct] = useState(false);

  useEffect(() => {
    function handlePurchase(event: MouseEvent) {
      if (!(event.target instanceof Element)) {
        return;
      }

      if (event.target.closest("[data-purchase-trigger]")) {
        setHasProduct(true);
      }
    }

    document.addEventListener("click", handlePurchase);
    return () => document.removeEventListener("click", handlePurchase);
  }, []);

  return (
    <HeaderCart
      hasProduct={hasProduct}
      onClearProduct={() => setHasProduct(false)}
    />
  );
}
