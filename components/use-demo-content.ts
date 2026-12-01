"use client";

import { useEffect, useState } from "react";
import { DemoContent, initialDemoContent, loadDemoContent } from "@/lib/demo-content";

export function useDemoContent() {
  const [content, setContent] = useState<DemoContent>(initialDemoContent);

  useEffect(() => {
    const sync = () => setContent(loadDemoContent());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("lulinha-demo-content", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("lulinha-demo-content", sync);
    };
  }, []);

  return content;
}
