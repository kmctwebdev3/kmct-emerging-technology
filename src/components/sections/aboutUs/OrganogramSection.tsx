import Container from "@/components/layout/Container";
import { Animate } from "@/components/animations";
import Link from "next/link";
import { FiDownload } from "react-icons/fi";
import type { OrganogramData } from "@/template/about/types";

export interface OrganogramSectionProps {
  data?: OrganogramData;
}

export default function OrganogramSection({ data }: OrganogramSectionProps) {
  const rawEyebrow = data?.eyebrow || "-COLLEGE STRUCTURE";
  const formattedEyebrow =
    rawEyebrow.startsWith("-") || rawEyebrow.startsWith("—")
      ? rawEyebrow
      : `-${rawEyebrow}`;

  const title = data?.title || "Explore our organogram";
  const button = data?.button || {
    label: "Download Organogram",
    href: "/organogram",
  };

  return (
    <section className="w-full bg-white pb-16 md:pb-24 pt-4">
      <Container>
        <Animate
          as="div"
          variant="fadeUp"
          className="w-full max-w-8xl mx-auto rounded-[10px] border border-[#F0E4E7] bg-[#FAF5F6] px-6 sm:px-8 md:px-12 py-5 sm:py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          {/* Left Title and Eyebrow */}
          <div>
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-primary block mb-1">
              {formattedEyebrow}
            </span>
            <h3 className="text-xl sm:text-2xl font-semibold text-dark tracking-tight">
              {title}
            </h3>
          </div>

          {/* Right Action Button */}
          {button && button.label && (
            <div className="shrink-0 w-full sm:w-auto flex items-center justify-end">
              <div className="hidden sm:block h-10 sm:h-11 w-px bg-[#EAE0E3] mr-6 sm:mr-8 shrink-0" />
              <Link
                href={button.href || "#"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-[8px] bg-primary hover:bg-[#401C2B] px-6 py-3 text-xs sm:text-[13px] font-medium text-white shadow-xs transition-all duration-200"
              >
                <FiDownload className="w-4 h-4 shrink-0 text-white" />
                <span className="w-px h-3.5 bg-white/25 shrink-0" />
                <span className="tracking-wide">{button.label}</span>
              </Link>
            </div>
          )}
        </Animate>
      </Container>
    </section>
  );
}
