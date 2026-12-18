import type { Project } from '@/types';

export default function ProjectImage({ project }: { project: Project }) {
  return (
    <div className="aspect-[2/1] w-full overflow-hidden rounded-sm bg-[#becbb0]">
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.image} alt={project.name} className="size-full object-cover" />
      ) : (
        <div className="grid size-full place-items-center font-serif text-3xl text-[#4d5a40]">{project.name}</div>
      )}
    </div>
  );
}
