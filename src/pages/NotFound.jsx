import { Link } from "react-router-dom";
import { Home, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import GradientOrbs from "@/components/ui/GradientOrbs";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <GradientOrbs />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-28 text-center">
        <div className="font-display font-bold text-[22vw] md:text-[160px] leading-none text-gradient select-none">
          404
        </div>
        <h1 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight">
          This page wandered off-canvas.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-secondary">
          The page you're looking for doesn't exist — or it was generated in a parallel universe.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/"><Button iconLeft={<Home size={14} />}>Back home</Button></Link>
          <Link to="/generate"><Button variant="secondary" iconRight={<ArrowRight size={14} />}>Start creating</Button></Link>
        </div>
      </div>
    </section>
  );
}
