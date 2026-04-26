import { Skill } from "@/app/types/types";
// type SkillsListItemProps = {
//   name: Skill["name"];
//   icon: Skill["icon"];
//   index: number;
// };
type SkillsListItemProps = Skill & { index: number };
export const SkillsListItem = ({
  name,
  icon: Icon,
  index,
}: SkillsListItemProps) => {
  const animationDelay = (index + 1) * 100;
  return (
    <li
      className="shrink-0 items-center gap-2 bg-slate-700 rounded px-3 py-2 animate-slideToTop flex group hover:scale-110 transition-transform duration-300"
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <Icon className="h-5 w-5" />
      <span className="text-zinc-100 font-normal font-sans truncate text-ellipsis group-hover:text-zinc-400 transition-all duration-300">
        {name}
      </span>
    </li>
  );
};
