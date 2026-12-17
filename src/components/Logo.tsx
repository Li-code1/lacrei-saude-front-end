/**
 * Placeholder simples do símbolo "LS". Troque pelo SVG oficial exportado do Figma (Marsha).
 */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" role="img" aria-label="Lacrei Saúde" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#018762" />
      <text x="20" y="27" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff" fontFamily="Nunito, sans-serif">LS</text>
    </svg>
  );
}
