// Base servings for the original recipe
const BASE_SERVINGS = 30;

/**
 * Converts fractions to decimal numbers
 */
function fractionToDecimal(fraction: string): number {
  const fractionMap: Record<string, number> = {
    '¼': 0.25,
    '½': 0.5,
    '¾': 0.75,
    '⅓': 0.333,
    '⅔': 0.667,
    '⅛': 0.125,
    '⅜': 0.375,
    '⅝': 0.625,
    '⅞': 0.875,
    '⅕': 0.2,
    '⅖': 0.4,
    '⅗': 0.6,
    '⅘': 0.8,
  };
  return fractionMap[fraction] || 0;
}

/**
 * Converts a decimal to the nearest fraction string
 */
function decimalToFraction(decimal: number): string {
  const fractions = [
    { value: 0.875, symbol: '⅞' },
    { value: 0.75, symbol: '¾' },
    { value: 0.667, symbol: '⅔' },
    { value: 0.625, symbol: '⅝' },
    { value: 0.5, symbol: '½' },
    { value: 0.4, symbol: '⅖' },
    { value: 0.375, symbol: '⅜' },
    { value: 0.333, symbol: '⅓' },
    { value: 0.25, symbol: '¼' },
    { value: 0.2, symbol: '⅕' },
    { value: 0.125, symbol: '⅛' },
  ];

  const wholePart = Math.floor(decimal);
  const fractionalPart = decimal - wholePart;

  if (fractionalPart < 0.05) {
    return wholePart > 0 ? wholePart.toString() : '';
  }

  // Find closest fraction
  const closest = fractions.reduce((prev, curr) => {
    return Math.abs(curr.value - fractionalPart) < Math.abs(prev.value - fractionalPart)
      ? curr
      : prev;
  });

  if (Math.abs(closest.value - fractionalPart) < 0.05) {
    return wholePart > 0 ? `${wholePart}${closest.symbol}` : closest.symbol;
  }

  // Return as decimal if no close fraction match
  return decimal.toFixed(1).replace(/\.0$/, '');
}

function parseLeadingAmount(str: string): { value: number; rest: string } | null {
  const mixed = str.match(/^(\d+)\s*([¼½¾⅓⅔⅛⅜⅝⅞⅕⅖⅗⅘])/);
  if (mixed) {
    return {
      value: parseInt(mixed[1], 10) + fractionToDecimal(mixed[2]),
      rest: str.substring(mixed[0].length).trim(),
    };
  }
  const frac = str.match(/^([¼½¾⅓⅔⅛⅜⅝⅞⅕⅖⅗⅘])/);
  if (frac) {
    return {
      value: fractionToDecimal(frac[1]),
      rest: str.substring(frac[0].length).trim(),
    };
  }
  const dec = str.match(/^(\d+\.?\d*)/);
  if (dec) {
    return {
      value: parseFloat(dec[1]),
      rest: str.substring(dec[0].length).trim(),
    };
  }
  return null;
}

function scaleParenthetical(restOfString: string, ratio: number): string {
  if (!restOfString.includes('(')) {
    return restOfString;
  }
  const parts = restOfString.match(/^([^(]*)\(([^)]+)\)(.*)$/);
  if (!parts) {
    return restOfString;
  }
  const beforeParen = parts[1].trim();
  const insideParen = parts[2].trim();
  const afterParen = parts[3];

  const parsedParen = parseLeadingAmount(insideParen);
  if (!parsedParen) {
    return restOfString;
  }

  const scaledParenValue = parsedParen.value * ratio;
  const scaledParenString = decimalToFraction(scaledParenValue);
  const formattedInside = parsedParen.rest
    ? `${scaledParenString} ${parsedParen.rest}`
    : scaledParenString;

  return beforeParen
    ? `${beforeParen} (${formattedInside})${afterParen}`
    : `(${formattedInside})${afterParen}`;
}

/**
 * Scales an ingredient amount based on servings ratio
 */
export function scaleIngredient(amount: string, currentServings: number): string {
  if (currentServings === BASE_SERVINGS) {
    return amount;
  }

  const ratio = currentServings / BASE_SERVINGS;

  const noScalePatterns = /to taste|pinch|dash|handful|bunch/i;
  if (noScalePatterns.test(amount)) {
    return amount;
  }

  const parsed = parseLeadingAmount(amount);
  if (!parsed) {
    return amount;
  }

  const scaledValue = parsed.value * ratio;
  const scaledString = decimalToFraction(scaledValue);
  const scaledRest = scaleParenthetical(parsed.rest, ratio);

  const result = scaledRest ? `${scaledString} ${scaledRest}` : scaledString;
  return result.replace(/\b1\s+(cups|teaspoons|tablespoons)\b/g, (_, u) => `1 ${u.slice(0, -1)}`);
}
