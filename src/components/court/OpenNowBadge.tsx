import { getOpenState } from '../../utils/openingHours';

interface Props {
  openingHours?: string;
  size?: 'sm' | 'md';
}

/**
 * 依 opening_hours 顯示「現在開放中／已打烊」。
 * 無法可靠解析時不顯示任何內容（不誤導使用者）。
 */
export default function OpenNowBadge({ openingHours, size = 'sm' }: Props) {
  const state = getOpenState(openingHours);
  if (state.status === 'unknown') return null;

  const text = size === 'md' ? 'text-base' : 'text-[15px]';
  const open = state.status === 'open';
  return (
    <span className={`inline-flex items-center gap-1.5 font-bold ${text} ${open ? 'text-turf' : 'text-neutral-500'}`}>
      <span className={`h-2.5 w-2.5 rounded-full border-2 border-current ${open ? 'bg-ball' : ''}`} aria-hidden />
      {state.status === 'open' ? (state.always ? '24 小時開放' : `開放中${state.closesAt ? `，${state.closesAt} 打烊` : ''}`) : `已打烊${state.opensAt ? `，${state.opensAt} 開` : ''}`}
    </span>
  );
}
