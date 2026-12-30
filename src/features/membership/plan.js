/** How often a membership is paid: per is 'year' or 'lifetime' */
export const perText = (per, tx) => (per === 'year' ? tx('a year', 'ஆண்டுக்கு') : tx('once, for life', 'ஒருமுறை, வாழ்நாள் முழுவதும்'));
