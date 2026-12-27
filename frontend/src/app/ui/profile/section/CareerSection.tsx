import { useCareerSection } from "@/app/hooks/profile/useCareerSection";
import CareerItem from "@/app/ui/profile/section/CareerItem";

export default function CareerSection() {
  const { processedCareerData } = useCareerSection();

  return (
    <section>
      <h2 className="text-on-sky-subtle mb-10 text-3xl font-bold text-gray-900">
        経歴
      </h2>
      <div className="relative sm:ml-[calc(3.75rem-9px)]">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-4 xl:top-8 left-2 border-l-2 border-dashed border-gray-500"
        />
        <ol className="space-y-8">
          {processedCareerData.map((career) => (
            <CareerItem
              key={`${career.company}-${career.period}`}
              {...career}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
