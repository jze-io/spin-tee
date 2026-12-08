import { forwardRef } from "react";

const MediaImage = forwardRef(function MediaImage(
  {
    src,
    alt = "",
    className = "",
    fit = "cover",
    position = "50% 50%",
    style,
  },
  ref
) {
  return (
    <img
      ref={ref}
      className={`media-image ${className}`}
      src={src}
      alt={alt}
      style={{
        objectFit: fit,
        objectPosition: position,
        ...style,
      }}
    />
  );
});

export default MediaImage;
