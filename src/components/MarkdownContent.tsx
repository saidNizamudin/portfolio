import ReactMarkdown from "react-markdown";

type MarkdownContentProps = {
  content: string;
  className?: string;
};

export default function MarkdownContent({
  content,
  className = "",
}: MarkdownContentProps) {
  return (
    <div className={`prose-docs ${className}`}>
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
