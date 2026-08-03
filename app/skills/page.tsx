import PageHeading from "@/components/PageHeading";
import ProgressBar from "@/components/ui/ProgressBar";
import { skillCategories } from "@/types/data";

const Skills = () => {
  return (
    <div className="sm:px-10 px-7">
      <div className="text-black-100 dark:text-white min-h-screen py-12 sm:p-8">
        <div className="container mx-auto text-center ">
          <PageHeading
            title="Skills"
            subtitle="Proficiencies that drive My Projects"
          />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto text-left">
            {skillCategories.map((categoryObj, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 flex flex-col"
              >
                <h3 className="text-xl font-bold mb-4 text-teal-600 dark:text-teal-400 border-b border-gray-100 dark:border-gray-700 pb-2">
                  {categoryObj.category}
                </h3>
                <div className="space-y-3">
                  {categoryObj.skills.map((skill, sIdx) => (
                    <ProgressBar
                      key={sIdx}
                      skill={skill.name}
                      progress={skill.level}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
