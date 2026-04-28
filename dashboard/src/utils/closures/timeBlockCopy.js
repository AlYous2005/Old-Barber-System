export const TIME_BLOCK_TYPE = {
  RECURRING: 'recurring_working_days',
  SPECIFIC: 'specific_date',
};

export function timeBlockTypeBadgeLabel(blockType) {
  if (blockType === TIME_BLOCK_TYPE.RECURRING) return 'يتكرر في الدوام';
  if (blockType === TIME_BLOCK_TYPE.SPECIFIC) return 'ليوم محدد';
  return blockType;
}

export function formatTimeForInput(value) {
  if (!value) return '';
  return String(value).slice(0, 5);
}
