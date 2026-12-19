import Link from "next/link";
import { CurationIcon, ExecutionIcon, JourneyIcon, SparkIcon, StrategyIcon, VisionIcon } from "@/components/icons";
import { Typed } from "@/components/motion/Typed";

/** The old site's five steps, word for word. */
const STEPS = [
  { title: "Vision", text: "Share your goals and requirements. We listen carefully to capture your unique travel style.", Icon: VisionIcon },
  { title: "Strategy", text: "We assess visa eligibility and create a clear documentation and travel plan.", Icon: StrategyIcon },
  { title: "Curation", text: "Our team researches and presents bespoke options aligned with your vision.", Icon: CurationIcon },
  { title: "Execution", text: "All bookings, docs, and logistics are finalized and organized for you.", Icon: ExecutionIcon },
  { title: "Journey", text: "Travel with confidence, supported by our team 24/7 along the way.", Icon: JourneyIcon },
];

/** Numbered steps with line icons, like the reference's "How it works". */
export function HowItWorks({
  title = "How it works",
  showLink = true,
}: {
  title?: string;
  /** The homepage links to the full process; the How it works page itself does not. */
  showLink?: boolean;
}) {
  return (
    <section aria-labelledby="how-it-works" className="container-site pt-24 md:pt-36">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end" data-reveal>
        <h2 id="how-it-works" className="h-xl" data-type>
          <Typed>{title}</Typed>
        </h2>
        <p className="max-w-[40ch] text-lg text-soft type-after [--type-step:14ms]" data-type>
          <Typed>Simple. Visual. Calm. Remove friction from your travel planning.</Typed>
        </p>
      </div>

      <ol className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 xl:grid-cols-5" data-reveal>
        {STEPS.map(({ title, text, Icon }, i) => (
          <li key={title} className="flex flex-col">
            <div className="flex items-start gap-2">
              <Icon className="size-12 text-white" />
              <span className="text-xs font-semibold text-faint tabular-nums">0{i + 1}</span>
            </div>
            <h3 className="mt-8 text-lg font-semibold tracking-tight xl:mt-24">{title}</h3>
            <p className="mt-3 max-w-[30ch] text-[0.9375rem] text-soft">{text}</p>
          </li>
        ))}
      </ol>

      {showLink ? (
        <Link href="/how-it-works" className="mt-12 inline-flex min-h-11 items-center gap-2 font-semibold tracking-tight hover:text-sun">
          See the full process
          <SparkIcon className="size-4" />
        </Link>
      ) : null}
    </section>
  );
}
