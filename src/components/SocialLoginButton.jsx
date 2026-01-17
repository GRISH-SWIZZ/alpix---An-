export default function SocialLoginButton({ 
  icon: Icon, 
  label, 
  onClick, 
  disabled = false,
  loading = false 
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      className="w-full flex items-center justify-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-lg bg-white text-black font-heading font-medium transition-all duration-300 hover:border-sage hover:bg-mint/20 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <Icon className="w-5 h-5" />
      <span>{loading ? 'Connecting...' : label}</span>
    </button>
  );
}
