import React, { useId } from 'react';

interface SplitTextProps {
  text: string;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export const SplitText: React.FC<SplitTextProps> = ({ 
  text, 
  className = '', 
  tag = 'h2' 
}) => {
  const id = useId();
  const words = text.split(' ');

  const Tag = tag;

  return (
    <Tag className={`inline-block overflow-hidden ${className}`}>
      {words.map((word, wordIndex) => (
        <span key={`${id}-word-${wordIndex}`} className="inline-block overflow-hidden pb-1 mr-[0.25em]">
          <span className="split-word inline-block transform translate-y-full opacity-0">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
};