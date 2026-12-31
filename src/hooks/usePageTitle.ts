import { useEffect } from 'react';
import { initialHead, isInitialPage } from '../utils/initialPage';

const BASE_TITLE = '匹克大師台灣 | Picklemaster Taiwan';

/** 直接打開的頁面沿用 HTML 裡寫好的標題；站內換頁才用這裡的 */
export const usePageTitle = (pageTitle?: string) => {
  useEffect(() => {
    if (initialHead && isInitialPage(window.location.pathname)) document.title = initialHead.title;
    else document.title = pageTitle ? `${pageTitle} - ${BASE_TITLE}` : `${BASE_TITLE} - 台灣匹克球玩家社群與資源平台`;
  }, [pageTitle]);
};
