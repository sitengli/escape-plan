/** 按列表索引生成与主题联动的封面渐变，避免纯灰占位 */
export function projectHeroStyle(index) {
  const angle = 115 + (index % 6) * 22
  const mix = 16 + (index % 5) * 5
  return {
    background: `linear-gradient(${angle}deg, color-mix(in srgb, var(--accent) ${mix}%, transparent) 0%, var(--surface-2) 52%, var(--surface-2) 100%)`,
  }
}
