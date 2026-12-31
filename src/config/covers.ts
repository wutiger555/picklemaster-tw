import type { ArticleCategory } from '../data/articlesData';
import { sceneUrl } from './scenes';

const BY_SLUG: Record<string, string> = {
  'beginner-first-paddle-2026': 'equipment',
  'paddle-specs-explained-2026': 'paddles',
  'buy-paddle-taiwan-2026': 'equipment',
  '2026-best-pickleball-paddles': 'paddles',
  '2026-best-pickleball-shoes': 'concepts',
  'indoor-vs-outdoor-balls': 'articles',
  'pickleball-injury-prevention': 'techniques',
  'pickleball-nutrition-fitness': 'training',
  'taiwan-pickleball-lessons-guide': 'learning',
  'first-open-play-guide': 'play',
  'senior-pickleball-guide': 'newcomer',
  'doubles-vs-singles': 'playbook',
  'taiwan-pro-pickleball-2026': 'aepl',
  'pickleball-vs-tennis-badminton-padel': 'ratings',
};
const BY_CATEGORY: Record<ArticleCategory, string> = {
  器材評測: 'equipment',
  運動科學: 'training',
  技術戰術: 'playbook',
  族群指南: 'newcomer',
  規則知識: 'rules',
  比較分析: 'ratings',
  產業動態: 'aepl',
};

/** 專欄封面：用全站同一套場景，新文章沒指定就照分類挑 */
export const coverOf = (slug: string, category: ArticleCategory) => sceneUrl(BY_SLUG[slug] ?? BY_CATEGORY[category]);
