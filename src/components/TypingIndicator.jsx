export default function TypingIndicator() {
  return (
    <div className="flex justify-start mb-4">
      <div className="bg-mint px-5 py-3 rounded-2xl rounded-bl-md">
        <p className="font-heading text-xs font-semibold text-sage mb-2">
          ALPIX
        </p>
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 bg-sage rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
          <span className="w-2 h-2 bg-sage rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
          <span className="w-2 h-2 bg-sage rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
        </div>
      </div>
    </div>
  );
}
