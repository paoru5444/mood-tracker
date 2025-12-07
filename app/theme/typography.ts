export const fontSize = {
  xs: "12px",
  sm: "13px",
  md: "15px",
  lg: "18px",
  xl: "20px",
  ["2xl"]: "24px",
  ["3xl"]: "28px",
  ["4xl"]: "32px",
  ["5xl"]: "40px",
  ["6xl"]: "46px",
  ["7xl"]: "52px",
};

export const lineHeight = {
  xs: "100%",
  sm: "110px",
  md: "120px",
  lg: "130px",
  xl: "140px",
};

export const letterSpacing = {
  xs: "-2px",
  sm: "-0.3px",
  md: "0px",
};

export const typographyDesktopPresets = {
  h1: `text-[${fontSize["7xl"]}] leading-[${lineHeight.xl}] tracking-[${letterSpacing.xs}]`,
  h2: `text-[${fontSize["5xl"]}] leading-[${lineHeight.md}] tracking-[${letterSpacing.sm}]`,
  h3: `text-[${fontSize["4xl"]}] leading-[${lineHeight.xl}] tracking-[${letterSpacing.sm}]`,
  h4: `text-[${fontSize["2xl"]}] leading-[${lineHeight.xl}] tracking-[${letterSpacing.md}]`,
  h5: `text-[${fontSize.xl}] leading-[${lineHeight.xl}] tracking-[${letterSpacing.md}]`,
  subtitle: `text-[${fontSize.lg}] leading-[${lineHeight.md}] tracking-[${letterSpacing.md}]`,
  body: `text-[${fontSize.md}] leading-[${lineHeight.xs}] tracking-[${letterSpacing.md}]`,
  caption: `text-[${fontSize.sm}] leading-[${lineHeight.xs}] tracking-[${letterSpacing.md}]`,
  overline: `text-[${fontSize.xs}] leading-[${lineHeight.sm}] tracking-[${letterSpacing.md}]`,
};

export const typographyMobilePresets = {
  h1: `text-[${fontSize["6xl"]}] leading-[${lineHeight.md}] tracking-[${letterSpacing.xs}]`,
  h2: `text-[${fontSize["4xl"]}] leading-[${lineHeight.md}] tracking-[${letterSpacing.sm}]`,
  h3: `text-[${fontSize["3xl"]}] leading-[${lineHeight.lg}] tracking-[${letterSpacing.sm}]`,
  h4: `text-[${fontSize["2xl"]}] leading-[${lineHeight.xl}] tracking-[${letterSpacing.md}]`,
  h5: `text-[${fontSize.xl}] leading-[${lineHeight.xl}] tracking-[${letterSpacing.md}]`,
  subtitle: `text-[${fontSize.lg}] leading-[${lineHeight.md}] tracking-[${letterSpacing.md}]`,
  body: `text-[${fontSize.md}] leading-[${lineHeight.xs}] tracking-[${letterSpacing.md}]`,
  caption: `text-[${fontSize.sm}] leading-[${lineHeight.xs}] tracking-[${letterSpacing.md}]`,
  overline: `text-[${fontSize.xs}] leading-[${lineHeight.sm}] tracking-[${letterSpacing.md}]`,
};

export const typographyPreset = typographyDesktopPresets;
