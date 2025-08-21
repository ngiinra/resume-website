export default function ProjectTags({ tags }: { tags: string[] }) {
  return (
    <div className="w-fit flex gap-3 rounded-md overflow-hidden md:bg-[rgba(0,0,100,0.6)] md:text-white py-2 px-3 text-sm">
      {tags.map((tag) => (
        <p key={tag}>{tag}</p>
      ))}
    </div>
  );
}
