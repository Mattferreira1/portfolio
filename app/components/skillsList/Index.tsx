import { Skills } from "./SkillsList";
import { SkillsListItem } from "./SkillsListItem";

const SkillsList = () => {
  return (
    <ul className="w-full py-5 grid grid-cols-3 items-start justify-start gap-3 text-zinc-300">
      {Skills.map(({ name, svg }, index) => (
        <SkillsListItem name={name} icon={svg} index={index} key={index} />
      ))}
    </ul>
  );
};

export default SkillsList;
