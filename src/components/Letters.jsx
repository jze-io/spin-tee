const CUTS = {
  W: ["v", 50],
  O: ["v", 50],
  R: ["v", 29],
  K: ["v", 27],
  U: ["v", 50],
  T: ["h", 21],
  F: ["v", 29],
  E: ["v", 29],
  S: ["v", 50],
  H: ["v", 29],
  I: ["h", 52],
  Y: ["h", 50],
  N: ["v", 29],
  X: ["h", 50],
  C: ["v", 52],
  A: ["h", 62],
};

function stencilStyle(character) {
  const cut = CUTS[character.toUpperCase()];
  if (!cut) return undefined;

  const direction = cut[0] === "v" ? "90deg" : "180deg";
  const position = cut[1];
  const mask = `linear-gradient(${direction}, #000 0, #000 calc(${position}% - 0.034em), transparent calc(${position}% - 0.034em), transparent calc(${position}% + 0.034em), #000 calc(${position}% + 0.034em), #000 100%)`;

  return {
    "--mask": mask,
    WebkitMaskImage: mask,
    maskImage: mask,
  };
}

export function LetterSpans({ text, stencil = false }) {
  return Array.from(text).map((character, index) => (
    <span
      key={index}
      className={`char${stencil ? " stencil-letter" : ""}${
        character === " " ? " space" : ""
      }`}
      style={stencil ? stencilStyle(character) : undefined}
    >
      {character === " " ? "\u00A0" : character}
    </span>
  ));
}

export function StencilText({ text, className = "" }) {
  return (
    <span className={`stencil-run ${className}`}>
      <LetterSpans text={text} stencil />
    </span>
  );
}

export function MarqueeSpans({ text }) {
  return Array.from(text).map((character, index) =>
    character === " " ? (
      <span className="marquee-space" key={index} />
    ) : (
      <span
        className="char stencil-letter"
        key={index}
        style={stencilStyle(character)}
      >
        {character}
      </span>
    )
  );
}
