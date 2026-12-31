/**
 * 伺服器第一次給的那一頁。預渲染的標題、描述、結構化資料是照每一頁寫的（scripts/generate-static-pages.cjs），
 * 程式跑起來後要沿用，不要換成比較短的通用版，也不要再放一份重複的結構化資料。
 */
const norm = (p: string) => p.replace(/\/+$/, '') || '/';
const meta = (q: string) => document.querySelector<HTMLMetaElement>(q)?.content ?? '';

const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
const canonicalPath = canonical ? norm(new URL(canonical).pathname) : '';
/** 404 轉址過來時 HTML 是首頁的，網址卻是別頁，不能沿用 */
const usable = !!document.querySelector('#root > *') && canonicalPath === norm(window.location.pathname);

export const initialHead = usable ? { title: document.title, description: meta('meta[name="description"]'), keywords: meta('meta[name="keywords"]') } : null;

export const isInitialPage = (pathname: string) => usable && norm(pathname) === canonicalPath;

type Node = Record<string, unknown>;
const nodesOf = (d: unknown): Node[] => (Array.isArray(d) ? d : ((d as { '@graph'?: Node[] })['@graph'] ?? [d as Node]));
const typesOf = (d: unknown) => nodesOf(d).map((n) => String(n['@type']));
const parse = (s: string): unknown => {
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
};

/** HTML 裡屬於這一頁的結構化資料；全站共用的（WebSite、WebPage）不算 */
const fromHtml = [...document.head.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]')]
  .map((el) => ({ el, types: typesOf(parse(el.textContent ?? '')) }))
  .filter((x) => !x.types.includes('WebSite') && x.types.some((t) => t !== 'WebPage'));

/** 換到別頁時，把第一頁的結構化資料拿掉 */
export const dropInitialJsonLd = (pathname: string) => {
  if (!isInitialPage(pathname)) fromHtml.forEach((x) => x.el.remove());
};

/** 放一份結構化資料；HTML 已經有同類型的就不再放。回傳的 remove 給 useEffect 清理用 */
export const setJsonLd = (key: string, data: object): { remove: () => void } => {
  document.querySelector(`script[data-structured="${key}"]`)?.remove();
  dropInitialJsonLd(window.location.pathname);
  const have = new Set(fromHtml.filter((x) => x.el.isConnected).flatMap((x) => x.types));
  const nodes = nodesOf(data);
  const keep = nodes.filter((n) => !have.has(String(n['@type'])));
  if (!keep.length) return { remove: () => {} };
  const s = document.createElement('script');
  s.type = 'application/ld+json';
  s.dataset.structured = key;
  s.textContent = JSON.stringify(keep.length === nodes.length ? data : { '@context': 'https://schema.org', '@graph': keep });
  document.head.append(s);
  return { remove: () => s.remove() };
};
