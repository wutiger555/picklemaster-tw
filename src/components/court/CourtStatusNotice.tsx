import type { Court } from '../../types';

const LABEL: Record<NonNullable<Court['status']>, string> = {
  temporarily_closed: '暫時關閉',
  permanently_closed: '已歇業',
};

/** 列表／地圖用的小標籤 */
export const CourtStatusChip = ({ status }: { status?: Court['status'] }) => {
  if (!status) return null;
  return (
    <span className="text-[15px] font-bold text-rally-dark">
      {LABEL[status]}
    </span>
  );
};

/**
 * 球場頁用的完整說明。
 * 一定顯示查證日期——沒有日期的「已關閉」跟沒有日期的「營業中」一樣不可信。
 */
const CourtStatusNotice = ({ court }: { court: Court }) => {
  if (!court.status) return null;
  return (
    <div className="bg-rally p-6 text-ink">
      <h2 className="font-round text-[28px] leading-tight">這座球場{LABEL[court.status]}</h2>
      {court.status_note && <p className="mt-2 max-w-[42em] text-[17px] leading-relaxed">{court.status_note}</p>}
      {court.status_verified && (
        <p className="mt-2">
          <time dateTime={court.status_verified}>{court.status_verified}</time> 查證。如果已經恢復，請告訴我們。
        </p>
      )}
    </div>
  );
};

export default CourtStatusNotice;
