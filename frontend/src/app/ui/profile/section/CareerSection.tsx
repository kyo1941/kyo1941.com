import { useCareerSection } from "@/app/hooks/profile/useCareerSection";
import CareerItem from "@/app/ui/profile/section/CareerItem";

export default function CareerSection() {
  const { processedCareerData } = useCareerSection();

  return (
    <section>
      <h2 className="text-on-sky-subtle mb-10 text-3xl font-bold text-gray-900">
        経歴
      </h2>
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-4 left-2 border-l-2 border-dashed border-gray-500 md:left-52"
        />
        <ol className="space-y-12">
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
