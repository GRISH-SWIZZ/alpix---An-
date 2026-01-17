export default function ChatMessage({ message, isUser }) {
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`max-w-[75%] px-5 py-3 rounded-2xl ${
          isUser
            ? 'bg-sage text-white rounded-br-md'
            : 'bg-mint text-black rounded-bl-md'
        }`}
      >
        {!isUser && (
          <p className="font-heading text-xs font-semibold text-sage mb-1">
            ALPIX
          </p>
        )}
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
      </div>
    </div>
  );
}
