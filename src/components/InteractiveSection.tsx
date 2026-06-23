import { AttentionVisualizer } from "./AttentionVisualizer";
import { MindGraphDemo } from "./MindGraphDemo";
import { SectionWrapper } from "./SectionWrapper";

export function InteractiveSection() {
  return (
    <SectionWrapper id="interactive" className="bg-card/30">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-violet">
          Demos
        </p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">Interactive</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Lightweight visualizations tied to my mechanistic interpretability work.
          Sample data only — no model inference at runtime.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <AttentionVisualizer />
          <MindGraphDemo />
        </div>
      </div>
    </SectionWrapper>
  );
}
