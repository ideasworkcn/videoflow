import React, { useEffect, forwardRef, useImperativeHandle } from 'react';

// @ts-ignore
import Reveal from "reveal.js";
// @ts-ignore
import Markdown from "reveal.js/plugin/markdown/markdown.esm.js";
// @ts-ignore
import Highlight from "reveal.js/plugin/highlight/highlight.esm.js";
// @ts-ignore
import Notes from "reveal.js/plugin/notes/notes.esm.js";
import "reveal.js/dist/reveal.css";
import "reveal.js/plugin/highlight/zenburn.css";
import "reveal.js/dist/theme/white.css";


interface PPTProps {
  pptContent: string;
}

const initializeReveal = (element: HTMLDivElement) => {
    if (!element) return null;
  
    try {
      const instance = new Reveal(element, {
        autoAnimate: true,
        plugins: [Markdown, Highlight, Notes],
        controls: true,
        controlsTutorial: true,
        controlsLayout: 'bottom-right',
        controlsBackArrows: 'faded',
        progress: true,
        fullscreen: true,
        embedded: true 
      });
  
      instance.initialize();
      return instance;
    } catch (error) {
      console.error('Failed to initialize Reveal.js:', error);
      return null;
    }
  };

const PPTComponent = forwardRef<Reveal.Api, PPTProps>(({ pptContent }, ref) => {
  const revealRef = React.useRef<HTMLDivElement>(null);
  const revealInstance = React.useRef<Reveal.Api | null>(null);

  const refreshReveal = (index?: number) => {
    if (!revealRef.current) return;
  
    const newInstance = initializeReveal(revealRef.current);
    if (newInstance) {
      revealInstance.current = newInstance;
      if (index !== undefined) {
        setTimeout(() => {
          newInstance.slide(index);
        }, 0);
      }
    }
  };

  useImperativeHandle(ref, () => ({
    toSlide: (index: number) => revealInstance.current?.slide(index),
    refreshCurrentSlide: () => revealInstance.current?.sync(),
    refresh: (index: number) => refreshReveal(index)
  }));

  useEffect(() => {
    if (revealRef.current) {
      revealInstance.current = initializeReveal(revealRef.current);
    }
  }, []);

  useEffect(() => {
    if (revealInstance.current) {
      const currentIndex = revealInstance.current.getState().indexh;
      refreshReveal(currentIndex);
    }
  }, [pptContent]);

  return (
    <div className="reveal reveal-edit w-full" ref={revealRef}>
      <div className="slides">
        <section
          data-markdown=""
          data-separator-notes="^note:"
          data-separator-vertical="^---"
        >
          <textarea 
            data-template
            defaultValue={pptContent}
          />
        </section>
      </div>
    </div>
  );
});

export default PPTComponent;
