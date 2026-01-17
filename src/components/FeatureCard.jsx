export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="group bg-white rounded-2xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-gray-100 hover:border-sage/20">
      {/* Icon */}
      <div className="w-14 h-14 rounded-xl bg-mint flex items-center justify-center mb-4 group-hover:bg-sage/10 transition-colors">
        <Icon className="w-7 h-7 text-sage" strokeWidth={1.5} />
      </div>

      {/* Content */}
      <h3 className="font-heading text-lg font-semibold text-black mb-2">
        {title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}
