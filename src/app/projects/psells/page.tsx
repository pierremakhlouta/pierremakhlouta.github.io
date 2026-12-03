import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";
import Gallery from "@/components/Gallery";
import Pipeline from "@/components/Pipeline";
import PsellsDiagram from "@/components/PsellsDiagram";
import { psells, psellsSite } from "@/content/projects";

export const metadata: Metadata = {
  title: "PSells case study",
  description: psells.summary,
  openGraph: { title: "PSells: Pierre Makhlouta", description: psells.summary },
};

export default function PsellsPage() {
  return (
    <CaseStudy
      project={psells}
      diagram={<PsellsDiagram />}
      extras={{
        website: (
          <Gallery
            shots={psellsSite}
            sizes="(min-width: 1024px) 520px, 100vw"
            className="grid grid-cols-1 items-start gap-x-8 gap-y-10 sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]"
          />
        ),
        deployment: <Pipeline />,
      }}
    />
  );
}
