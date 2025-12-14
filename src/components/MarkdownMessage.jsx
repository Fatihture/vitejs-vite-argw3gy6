import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function MarkdownMessage({ children }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: (props) => <a {...props} target="_blank" rel="noreferrer" />,
        code: ({ inline, children, ...props }) =>
          inline ? (
            <code {...props}>{children}</code>
          ) : (
            <pre style={{ overflowX: "auto" }}>
              <code {...props}>{children}</code>
            </pre>
          ),
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
