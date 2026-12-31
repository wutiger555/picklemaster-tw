import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  pageSEO,
  generateBreadcrumbStructuredData,
  equipmentProductData,
  courtsLocationData,
  learningCourseData,
  tournamentsEventData,
  ratingsDefinedTermSet,
  glossaryDefinedTermSet
} from '../../utils/seo';
import { dropInitialJsonLd, initialHead, isInitialPage, setJsonLd } from '../../utils/initialPage';

interface SEOHeadProps {
  page?: string;
  customTitle?: string;
  customDescription?: string;
  title?: string;
  description?: string;
  image?: string;
}

const SEOHead: React.FC<SEOHeadProps> = ({ page, customTitle, customDescription, title: propTitle, description: propDescription, image }) => {
  const location = useLocation();

  // 根據路徑自動判斷頁面
  const getPageFromPath = (pathname: string): string => {
    const path = pathname.replace('/picklemaster-tw', '').replace('/', '') || 'home';
    return path;
  };

  const currentPage = page || getPageFromPath(location.pathname);
  const seoConfig = pageSEO[currentPage] || pageSEO.home;

  // 直接打開的頁面，HTML 裡的標題和描述是照那一頁寫的，沿用
  const kept = isInitialPage(location.pathname) ? initialHead : null;
  const title = kept?.title || propTitle || customTitle || seoConfig.title;
  const description = kept?.description || propDescription || customDescription || seoConfig.description;
  const keywords = kept?.keywords || seoConfig.keywords;

  // 預渲染頁與 sitemap 都用帶尾斜線的網址（GitHub Pages 會把 /rules 轉到 /rules/），
  // 但 SPA 內部導覽的 pathname 不帶尾斜線，直接套用會把 canonical 覆寫成會轉址的網址。
  const canonicalUrl = `https://picklemastertw.com${location.pathname.replace(/\/?$/, '/')}`;

  useEffect(() => {
    // 更新 title
    document.title = title;

    // 更新或創建 meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // 更新或創建 meta keywords
    if (keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute('content', keywords);
    }

    // 更新 Open Graph tags
    const updateOGTag = (property: string, content: string) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    updateOGTag('og:title', title);
    updateOGTag('og:description', description);
    updateOGTag('og:url', canonicalUrl);
    if (image) {
      updateOGTag('og:image', image);
    }

    // 更新 Twitter tags
    const updateTwitterTag = (name: string, content: string) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    updateTwitterTag('twitter:title', title);
    updateTwitterTag('twitter:description', description);

    // 更新 canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // 結構化資料，離開頁面時一併拿掉
    dropInitialJsonLd(location.pathname);
    const added: { remove: () => void }[] = [];
    const breadcrumbItems = getBreadcrumbItems(currentPage);
    if (breadcrumbItems.length > 1) {
      added.push(setJsonLd('breadcrumb', generateBreadcrumbStructuredData(breadcrumbItems)));
    }
    const addStructuredData = (data: object, key: string) => added.push(setJsonLd(key, data));

    // 根據頁面添加對應的結構化資料
    if (currentPage === 'equipment') {
      addStructuredData(equipmentProductData, 'equipment');
    } else if (currentPage === 'courts') {
      addStructuredData(courtsLocationData, 'courts');
    } else if (currentPage === 'learning') {
      addStructuredData(learningCourseData, 'learning');
    } else if (currentPage === 'tournaments') {
      addStructuredData(tournamentsEventData, 'tournaments');
    } else if (currentPage === 'ratings') {
      addStructuredData(ratingsDefinedTermSet, 'ratings');
    } else if (currentPage === 'glossary') {
      addStructuredData(glossaryDefinedTermSet, 'glossary');
    }
    return () => added.forEach((x) => x.remove());
  }, [title, description, keywords, location.pathname, currentPage]);

  return null; // 這是一個只執行副作用的組件
};

// 生成麵包屑項目
const getBreadcrumbItems = (page: string): Array<{ name: string, url: string }> => {
  const baseUrl = 'https://picklemastertw.com';
  const breadcrumbs: Array<{ name: string, url: string }> = [
    { name: '首頁', url: baseUrl }
  ];

  const pageNames: Record<string, string> = {
    'courts': '球場地圖',
    'rules': '規則教學',
    'equipment': '裝備推薦',
    'learning-paths': '學習路徑',
    'learning': '技巧教學',
    'game': '匹克球遊戲',
    'scorer': '計分器',
    'resources': '學習資源',
    'about': '關於我們',
    'faq': '常見問題',
    'tournaments': '2026 賽事',
    'glossary': '術語字典',
    'ratings': 'DUPR 評級',
    'newcomer-guide': '新手懶人包',
    'techniques': '技巧百科',
    'articles': '深度專欄',
    'tools': '工具箱',
    'history': '編年史',
    'paddles': '球拍資料庫',
    'videos': '影片中心',
    'training-programs': '訓練菜單',
    'playbook': '戰術劇本',
    'hall-of-fame': '名人堂'
  };

  if (page !== 'home' && pageNames[page]) {
    breadcrumbs.push({
      name: pageNames[page],
      url: `${baseUrl}/${page}/`
    });
  }

  return breadcrumbs;
};

export default SEOHead;
