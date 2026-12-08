import { forwardRef } from "react";
import { MarqueeSpans } from "./Letters";

const MarqueeRow = forwardRef(function MarqueeRow({ text, className }, ref) {
  return (
    <div className={`marquee-row ${className}`} ref={ref}>
      {Array.from({ length: 6 }, (_, index) => (
        <span className="marquee-repeat" key={index}>
          <MarqueeSpans text={text} />
          <span className="marquee-space" />
        </span>
      ))}
    </div>
  );
});

export default MarqueeRow;
