import React, { useEffect, useRef, useState } from 'react';
const anime = (window as any).anime;

interface ScrambledTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
}

const chars = '!<>-_\\\\/[]{}—=+*^?#________0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export const ScrambledText: React.FC<ScrambledTextProps> = ({ text, className = '', delay = 0, duration = 1000 }) => {
  const [displayText, setDisplayText] = useState<string>(text.replace(/./g, '0'));
  const targetObj = useRef({ value: 0 });

  useEffect(() => {
    targetObj.current.value = 0;
    
    // Initial scramble
    setDisplayText(text.split('').map(c => c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]).join(''));

    let animation: any = null;
    try {
      if (typeof anime === 'function') {
        animation = anime({
          targets: targetObj.current,
          value: text.length,
          round: 1,
          delay,
          duration,
          easing: 'easeOutQuad',
          update: function(a: any) {
            const progress = Math.floor(Number(a.animations[0].currentValue));
            
            let newText = '';
            for (let i = 0; i < text.length; i++) {
              if (text[i] === ' ') {
                newText += ' ';
              } else if (i < progress) {
                newText += text[i];
              } else {
                newText += chars[Math.floor(Math.random() * chars.length)];
              }
            }
            setDisplayText(newText);
          }
        });
      } else {
        setDisplayText(text);
      }
    } catch (e) {
      console.error(e);
      setDisplayText(text);
    }

    return () => {
      if (animation) animation.pause();
    };
  }, [text, delay, duration]);

  return (
    <span className={className}>
      {displayText}
    </span>
  );
};
