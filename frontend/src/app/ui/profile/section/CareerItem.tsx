import { FiChevronDown } from "react-icons/fi";
import type { Career } from "@/app/data/careerData";

type Props = Career & { isCurrent: boolean };

function displayPeriod(period: string) {
  const [start, end] = period.split(" - ");
  return start === end ? start : `${start}〜${end}`;
}

function TaskDetail({ detail }: { detail: string }) {
  if (!/^https?:\/\//.test(detail)) return detail;
  return (
    <a
      href={detail}
      target="_blank"
      rel="noopener noreferrer"
      className="text-link-color break-all hover:underline"
    >
      {detail}
    </a>
  );
}

export default function CareerItem({
  company,
  url,
  isCurrent,
  period,
  position,
  tasks,
  technologies,
}: Props) {
  return (
    <li className="relative pl-9 text-gray-900">
      <span
        aria-hidden="true"
        className={`absolute top-2 left-[3px] xl:top-7 h-3 w-3 rounded-full ${isCurrent ? "bg-accent" : "bg-gray-900"}`}
      />
      <p className="text-on-sky text-gray-600 mb-2 xl:absolute xl:top-5.5 xl:right-full xl:mb-0 xl:pr-5 xl:text-right xl:whitespace-nowrap">
        {displayPeriod(period)}
        {isCurrent && (
          <span className="ml-2 font-bold text-accent xl:ml-0 xl:block">
            現在
          </span>
        )}
      </p>
      <details className="group sky-tile">
        <summary className="flex cursor-pointer rounded-2xl p-5 list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <div className="min-w-0">
            <h3 className="text-lg leading-snug font-semibold sm:text-xl">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-link-color-hover hover:underline"
              >
                {company}
              </a>
            </h3>
            <p className="mt-1 text-gray-600">{position}</p>
          </div>
          <FiChevronDown
            aria-hidden
            className="mt-1 h-6 w-6 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
          />
        </summary>
        <div className="px-5 pt-1 pb-6">
          <ul className="list-outside list-disc space-y-3 pl-5 marker:text-accent">
            {tasks.map((task) => (
              <li key={task.content} className="pl-1">
                {task.content}
                {task.details && (
                  <ul className="mt-2 list-outside list-[circle] space-y-1.5 pl-5 text-gray-600">
                    {task.details.map((detail) => (
                      <li key={detail} className="pl-1">
                        <TaskDetail detail={detail} />
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          {technologies.length > 0 && (
            <ul aria-label="使用技術" className="mt-5 flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-800"
                >
                  {technology}
                </li>
              ))}
            </ul>
          )}
        </div>
      </details>
    </li>
  );
}
