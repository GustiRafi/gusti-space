import { useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyCommandBlockProps {
  command: string;
  label?: string;
  showPromptPrefix?: boolean;
  onCopy?: (ref: React.RefObject<HTMLDivElement>) => void;
  className?: string;
}

const CopyCommandBlock = ({
  command,
  label,
  showPromptPrefix = true,
  onCopy,
  className = '',
}: CopyCommandBlockProps) => {
  const [copied, setCopied] = useState(false);
  const blockRef = useRef<HTMLDivElement>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    onCopy?.(blockRef);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={className}>
      {label && (
        <div className="mb-1.5 text-xs text-dim flex items-center justify-between gap-2">
          <span>// {label}</span>
        </div>
      )}
      <div
        ref={blockRef}
        onClick={handleCopy}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCopy();
          }
        }}
        title="Click to copy"
        className="group flex items-start justify-between gap-3 px-4 py-3 bg-muted/50 border border-border text-xs sm:text-sm font-mono cursor-pointer transition-all duration-100 hover:bg-muted/70 hover:border-foreground/20"
      >
        <code className="text-foreground whitespace-pre-wrap break-all leading-relaxed">
          {showPromptPrefix && <span className="text-dim select-none">› </span>}
          {command}
        </code>
        <span className="shrink-0 flex items-center gap-1 text-[11px] text-dim group-hover:text-foreground transition-colors pt-0.5">
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 status-merged" />
              <span className="status-merged">copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">copy</span>
            </>
          )}
        </span>
      </div>
    </div>
  );
};

export default CopyCommandBlock;
