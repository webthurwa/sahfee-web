"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { logEvent } from "firebase/analytics";
import { initFirebaseAnalytics } from "@/lib/firebase";

export function FirebaseAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    let active = true;
    initFirebaseAnalytics().then((analytics) => {
      if (!active || !analytics) return;
      logEvent(analytics, "page_view", {
        page_path: pathname,
        page_title: document.title,
      });
    });
    return () => {
      active = false;
    };
  }, [pathname]);

  return null;
}
