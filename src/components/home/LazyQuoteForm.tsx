"use client";
import dynamic from "next/dynamic";
import { useInView } from "@/lib/use-in-view";

const Skeleton = () => <div className="h-[420px] rounded-[14px] border border-white/15 bg-white/5" aria-hidden />;
// react-hook-form + zod only load when the form nears the viewport.
const QuickQuoteForm = dynamic(() => import("./QuickQuoteForm"), { ssr: false, loading: Skeleton });

export function LazyQuoteForm() {
  const [ref, near] = useInView<HTMLDivElement>("600px 0px");
  return <div ref={ref}>{near ? <QuickQuoteForm /> : <Skeleton />}</div>;
}
