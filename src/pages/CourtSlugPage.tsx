import type { ComponentType } from 'react';
import { useParams } from 'react-router-dom';
import { parseCourtSlug } from '../utils/slugify';
import { getCityBySlug } from '../utils/cityData';
import { getDistrictBySlug } from '../utils/districtData';
import { getAttributeBySlug } from '../utils/courtAttributes';
import CourtDetail from './CourtDetail';
import CityCourts from './CityCourts';
import DistrictCourts from './DistrictCourts';
import AttributeCourts from './AttributeCourts';
import CourtUpdates from './CourtUpdates';
import CourtFees from './CourtFees';
import SessionBoard from './SessionBoard';

// /courts/:slug 分派器：
//   court-{id}          → 球場詳細頁
//   城市 slug（taipei）  → 城市 Hub 頁
//   行政區 slug（taipei-neihu）→ 行政區頁
//   屬性 slug（free）    → 屬性清單頁
//   updates             → 球場動態（異動紀錄）
//   fees                → 場地費行情
//   sessions            → 每週球敘時刻表
// 這幾組 slug 不會撞名：court- 有前綴，城市與屬性各自在 CITY_INFO / COURT_ATTRIBUTES 裡列舉，updates、fees、sessions 是固定字串。
const FIXED_PAGES: Record<string, ComponentType | undefined> = { updates: CourtUpdates, fees: CourtFees, sessions: SessionBoard };

const CourtSlugPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const Fixed = slug ? FIXED_PAGES[slug] : undefined;
  if (Fixed) return <Fixed />;
  if (slug && !parseCourtSlug(slug)) {
    if (getCityBySlug(slug)) return <CityCourts />;
    if (getDistrictBySlug(slug)) return <DistrictCourts />;
    if (getAttributeBySlug(slug)) return <AttributeCourts />;
  }
  return <CourtDetail />;
};

export default CourtSlugPage;
