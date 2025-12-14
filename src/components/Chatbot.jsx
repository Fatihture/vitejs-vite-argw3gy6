import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function Chatbot({ text }) {
  return (
    <div className="flex gap-3 my-4 text-gray-600 text-sm flex-1">
      <span className="relative flex shrink-0 overflow-hidden rounded-full w-8 h-8">
        <div className="rounded-full bg-gray-100 border p-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-sparkles"
          >
            <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
            <path d="M20 3v4" />
            <path d="M22 5h-4" />
            <path d="M4 17v2" />
            <path d="M5 18H3" />
          </svg>
        </div>
      </span>
      <p className="leading-relaxed">
        <span className="block font-bold text-gray-700">AI </span>
        <span className="block whitespace-pre-wrap break-words">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              a: ({ node, ...props }) => (
                <a
                  {...props}
                  className="underline"
                  target="_blank"
                  rel="noreferrer"
                />
              ),
              code: ({ inline, children, ...props }) => (
                <code
                  {...props}
                  className={
                    inline
                      ? 'px-1 py-0.5 rounded bg-slate-100'
                      : 'block p-3 rounded bg-slate-100 overflow-x-auto'
                  }
                >
                  {children}
                </code>
              ),
            }}
          >
            {String(text ?? '')}
          </ReactMarkdown>
        </span>
      </p>
    </div>
  );
}
