export default function TechBadge({ name, icon: Icon }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-soft border border-gray-100 hover:border-sage/30 transition-all duration-300">
      {Icon && <Icon className="w-5 h-5 text-sage" strokeWidth={1.5} />}
      <span className="font-heading text-sm font-medium text-gray-700">
        {name}
      </span>
    </div>
  );
}
