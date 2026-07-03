const MONTHS_IT = [
  "gennaio",
  "febbraio",
  "marzo",
  "aprile",
  "maggio",
  "giugno",
  "luglio",
  "agosto",
  "settembre",
  "ottobre",
  "novembre",
  "dicembre",
];

export const currentMonthIt = (capitalize = true) => {
  const d = new Date();
  const m = MONTHS_IT[d.getMonth()];
  const name = capitalize ? m.charAt(0).toUpperCase() + m.slice(1) : m;
  return `${name} ${d.getFullYear()}`;
};

export const todayIt = () => {
  const d = new Date();
  return `${d.getDate()} ${MONTHS_IT[d.getMonth()]} ${d.getFullYear()}`;
};

export const todayShortIt = () => {
  const d = new Date();
  return `${d.getDate()} ${MONTHS_IT[d.getMonth()]}`;
};