export default function SectionHeading({ title, description }: { title: string; description: string; }) {
  return (
    <div className="mb-12 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">{title}</p>
      <p className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">{description}</p>
    </div>
  );
}
