import { Experiences } from "@/types/data";
import { FC } from "react";

type ExperienceProps = {
  experience: Experiences;
};

const ExperienceCard: FC<ExperienceProps> = ({ experience }) => {
  return (
    <div className="rounded-lg shadow-lg overflow-hidden transform hover:scale-[1.02] transition-transform duration-300 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 flex flex-col h-full">
      <div className="p-6 flex flex-col h-full justify-between">
        <div>
          <div className="flex items-center justify-between gap-4 mb-2">
            <h3 className="text-xl sm:text-2xl font-semibold text-teal-600 dark:text-teal-400">
              {experience.title}
            </h3>
            {/* {experience.logo && (
              <img
                src={experience.logo}
                alt={experience.company}
                className="h-8 w-auto object-contain dark:invert"
              />
            )} */}
          </div>
          <p className="font-medium text-gray-700 dark:text-gray-300">
            {experience.company}
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">
            {experience.yearRange}
          </p>

          {/* Render technologies */}
          {experience.technologies && experience.technologies.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-1.5">
              {experience.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 text-xs font-medium rounded bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Render description as bullets or text */}
          {Array.isArray(experience.description) ? (
            <ul className="text-sm list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300 text-left">
              {experience.description.map((bullet, i) => (
                <li key={i} className="leading-relaxed">
                  {bullet}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-600 dark:text-gray-300 text-left leading-relaxed">
              {experience.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
