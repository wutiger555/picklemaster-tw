import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../common/GlassCard';
import { SPORT_COMPARISON_FAQS as faqs } from '../../data/sportComparisonFaq';

interface SportFeature {
    name: string;
    pickleball: string | number;
    tennis: string | number;
    badminton: string | number;
    icon: string;
    unit?: string;
}

const SportComparison = () => {
    const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

    const features: SportFeature[] = [
        {
            name: '球場大小',
            pickleball: '13.4 x 6.1',
            tennis: '23.77 x 10.97',
            badminton: '13.4 x 6.1',
            icon: '📏',
            unit: '公尺',
        },
        {
            name: '球拍重量',
            pickleball: '200-250',
            tennis: '250-350',
            badminton: '70-100',
            icon: '⚖️',
            unit: '公克',
        },
        {
            name: '球的速度',
            pickleball: '中速',
            tennis: '快速',
            badminton: '極快',
            icon: '⚡',
        },
        {
            name: '體力消耗',
            pickleball: '中等',
            tennis: '高',
            badminton: '高',
            icon: '💪',
        },
        {
            name: '學習難度',
            pickleball: '容易',
            tennis: '困難',
            badminton: '中等',
            icon: '📚',
        },
        {
            name: '適合年齡',
            pickleball: '6-90歲',
            tennis: '8-70歲',
            badminton: '8-65歲',
            icon: '👥',
        },
        {
            name: '雙打流行度',
            pickleball: '極高',
            tennis: '中等',
            badminton: '高',
            icon: '🤝',
        },
        {
            name: '場地需求',
            pickleball: '小',
            tennis: '大',
            badminton: '小',
            icon: '🏟️',
        },
    ];


    return (
        <div className="space-y-12">
            {/* 匹克球優勢總覽 */}
            <GlassCard variant="light" size="lg">
                <div className="text-center mb-8">
                    <h3 className="text-3xl font-black text-neutral-900 mb-4">
                        為什麼選擇匹克球？
                    </h3>
                    <p className="text-neutral-600 max-w-2xl mx-auto">
                        匹克球結合了網球、羽球、桌球的優點，創造出一項全新的運動體驗
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-200"
                    >
                        <div className="text-4xl mb-3">✅</div>
                        <h4 className="text-xl font-bold text-emerald-700 mb-2">最容易上手</h4>
                        <p className="text-sm text-neutral-700">
                            學習曲線平緩，第一次打就能享受對打樂趣，不需要特殊體能或技巧基礎
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-200"
                    >
                        <div className="text-4xl mb-3">👥</div>
                        <h4 className="text-xl font-bold text-emerald-700 mb-2">適合所有人</h4>
                        <p className="text-sm text-neutral-700">
                            6-90 歲都能玩，體力消耗適中，受傷風險低，是最佳的全家運動
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-200"
                    >
                        <div className="text-4xl mb-3">🏟️</div>
                        <h4 className="text-xl font-bold text-emerald-700 mb-2">場地好找</h4>
                        <p className="text-sm text-neutral-700">
                            球場只需網球場的 1/4，羽球場也能直接使用，在台灣已有 200+ 個場地
                        </p>
                    </motion.div>
                </div>
            </GlassCard>

            {/* 數據對比表 */}
            <GlassCard variant="light" size="lg">
                <h3 className="text-2xl font-black text-neutral-900 mb-6">
                    規格數據對比
                </h3>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b-2 border-neutral-200">
                                <th className="text-left py-4 px-4 font-bold text-neutral-700">項目</th>
                                <th className="text-center py-4 px-4">
                                    <div className="flex flex-col items-center">
                                        <span className="text-2xl mb-1">🥒</span>
                                        <span className="font-bold text-emerald-600">匹克球</span>
                                    </div>
                                </th>
                                <th className="text-center py-4 px-4">
                                    <div className="flex flex-col items-center">
                                        <span className="text-2xl mb-1">🎾</span>
                                        <span className="font-bold text-yellow-600">網球</span>
                                    </div>
                                </th>
                                <th className="text-center py-4 px-4">
                                    <div className="flex flex-col items-center">
                                        <span className="text-2xl mb-1">🏸</span>
                                        <span className="font-bold text-blue-600">羽球</span>
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {features.map((feature, index) => (
                                <motion.tr
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors"
                                >
                                    <td className="py-4 px-4">
                                        <div className="flex items-center space-x-2">
                                            <span className="text-xl">{feature.icon}</span>
                                            <span className="font-semibold text-neutral-700">{feature.name}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 text-center">
                                        <div className="inline-block px-4 py-2 rounded-lg bg-emerald-100 text-emerald-700 font-bold">
                                            {feature.pickleball} {feature.unit || ''}
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 text-center">
                                        <div className="inline-block px-4 py-2 rounded-lg text-neutral-600">
                                            {feature.tennis} {feature.unit || ''}
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 text-center">
                                        <div className="inline-block px-4 py-2 rounded-lg text-neutral-600">
                                            {feature.badminton} {feature.unit || ''}
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </GlassCard>

            {/* 視覺化對比 - 改進版 */}
            <GlassCard variant="light" size="lg">
                <h3 className="text-2xl font-black text-neutral-900 mb-6">
                    球場大小視覺對比
                </h3>

                {/* 並排對比 */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    {/* 網球場 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="space-y-4"
                    >
                        <div className="text-center">
                            <div className="text-4xl mb-2">🎾</div>
                            <h4 className="text-xl font-bold text-yellow-600 mb-1">網球場</h4>
                            <p className="text-sm text-neutral-600">最大的球場</p>
                        </div>
                        <div className="relative bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border-2 border-yellow-400">
                            {/* 球場示意圖 */}
                            <div className="aspect-[23.77/10.97] bg-yellow-500/20 border-4 border-yellow-500 rounded-lg relative">
                                {/* 中線 */}
                                <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-yellow-600/50" />
                                {/* 發球線 */}
                                <div className="absolute top-1/4 left-0 right-0 h-1 bg-yellow-600/50" />
                                <div className="absolute bottom-1/4 left-0 right-0 h-1 bg-yellow-600/50" />
                            </div>
                            {/* 尺寸標註 */}
                            <div className="mt-4 space-y-2 text-center">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-neutral-600">長度：</span>
                                    <span className="font-bold text-yellow-700">23.77 公尺</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-neutral-600">寬度：</span>
                                    <span className="font-bold text-yellow-700">10.97 公尺</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-neutral-600">面積：</span>
                                    <span className="font-bold text-yellow-700">260.7 m²</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* 匹克球場 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-4"
                    >
                        <div className="text-center">
                            <div className="text-4xl mb-2">🥒</div>
                            <h4 className="text-xl font-bold text-emerald-600 mb-1">匹克球場</h4>
                            <p className="text-sm text-neutral-600">約為網球場的 1/4</p>
                        </div>
                        <div className="relative bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border-2 border-emerald-400 ring-4 ring-emerald-200">
                            {/* 球場示意圖 */}
                            <div className="aspect-[13.4/6.1] bg-emerald-500/20 border-4 border-emerald-500 rounded-lg relative overflow-hidden">
                                {/* 網子 (Net) - 垂直中線 */}
                                <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-emerald-600/80 -translate-x-1/2 z-10" />

                                {/* 廚房區 (Kitchen Zone) - 網前 7ft (約 15.9% 寬度) */}
                                {/* 使用 left/right 定位，從中間 (50%) 向外延伸約 16% */}
                                {/* 左側廚房線: 50% - 16% = 34% */}
                                {/* 右側廚房線: 50% + 16% = 66% (right = 34%) */}
                                <div className="absolute top-0 bottom-0 left-[34%] right-[34%] bg-emerald-600/20 border-l-2 border-r-2 border-emerald-600 flex items-center justify-center">
                                    <span className="text-[10px] font-bold text-emerald-800 whitespace-nowrap">
                                        廚房區
                                    </span>
                                </div>

                                {/* 發球中線 (Center Service Line) - 水平線 */}
                                {/* 從底線延伸到廚房線 */}
                                <div className="absolute top-1/2 left-0 w-[34%] h-0.5 bg-emerald-600/50 -translate-y-1/2" />
                                <div className="absolute top-1/2 right-0 w-[34%] h-0.5 bg-emerald-600/50 -translate-y-1/2" />
                            </div>
                            {/* 尺寸標註 */}
                            <div className="mt-4 space-y-2 text-center">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-neutral-600">長度：</span>
                                    <span className="font-bold text-emerald-700">13.4 公尺 (44 ft)</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-neutral-600">寬度：</span>
                                    <span className="font-bold text-emerald-700">6.1 公尺 (20 ft)</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-neutral-600">面積：</span>
                                    <span className="font-bold text-emerald-700">81.7 m²</span>
                                </div>
                                <div className="pt-2 border-t border-emerald-200">
                                    <span className="text-xs text-emerald-600 font-semibold">
                                        ✨ 廚房區深度：2.13 公尺 (7 ft)
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* 羽球場 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-4"
                    >
                        <div className="text-center">
                            <div className="text-4xl mb-2">🏸</div>
                            <h4 className="text-xl font-bold text-blue-600 mb-1">羽球場</h4>
                            <p className="text-sm text-neutral-600">與匹克球相同</p>
                        </div>
                        <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-400">
                            {/* 球場示意圖 */}
                            <div className="aspect-[13.4/6.1] bg-blue-500/20 border-4 border-blue-500 rounded-lg relative">
                                {/* 中線 */}
                                <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-blue-600/50" />
                                {/* 發球線 */}
                                <div className="absolute top-[20%] left-0 right-0 h-1 bg-blue-600/50" />
                                <div className="absolute bottom-[20%] left-0 right-0 h-1 bg-blue-600/50" />
                                {/* 單打邊線 */}
                                <div className="absolute top-0 bottom-0 left-[15%] w-1 bg-blue-600/30" />
                                <div className="absolute top-0 bottom-0 right-[15%] w-1 bg-blue-600/30" />
                            </div>
                            {/* 尺寸標註 */}
                            <div className="mt-4 space-y-2 text-center">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-neutral-600">長度：</span>
                                    <span className="font-bold text-blue-700">13.4 公尺</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-neutral-600">寬度：</span>
                                    <span className="font-bold text-blue-700">6.1 公尺</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-neutral-600">面積：</span>
                                    <span className="font-bold text-blue-700">81.7 m²</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* 比例對比圖 */}
                <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-2xl p-8">
                    <h4 className="text-lg font-bold text-neutral-800 mb-6 text-center">
                        📐 面積比例對比
                    </h4>
                    <div className="flex items-end justify-center gap-8">
                        {/* 網球場 */}
                        <motion.div
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="flex flex-col items-center origin-bottom"
                        >
                            <div className="w-24 bg-gradient-to-t from-yellow-500 to-yellow-400 rounded-t-lg shadow-lg" style={{ height: '260px' }}>
                                <div className="text-white font-bold text-sm text-center pt-2">100%</div>
                            </div>
                            <div className="mt-2 text-center">
                                <div className="text-sm font-bold text-yellow-600">網球</div>
                                <div className="text-xs text-neutral-600">260.7 m²</div>
                            </div>
                        </motion.div>

                        {/* 匹克球場 */}
                        <motion.div
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="flex flex-col items-center origin-bottom"
                        >
                            <div className="w-24 bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-lg shadow-lg" style={{ height: '81px' }}>
                                <div className="text-white font-bold text-sm text-center pt-2">31%</div>
                            </div>
                            <div className="mt-2 text-center">
                                <div className="text-sm font-bold text-emerald-600">匹克球</div>
                                <div className="text-xs text-neutral-600">81.7 m²</div>
                            </div>
                        </motion.div>

                        {/* 羽球場 */}
                        <motion.div
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex flex-col items-center origin-bottom"
                        >
                            <div className="w-24 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg shadow-lg" style={{ height: '81px' }}>
                                <div className="text-white font-bold text-sm text-center pt-2">31%</div>
                            </div>
                            <div className="mt-2 text-center">
                                <div className="text-sm font-bold text-blue-600">羽球</div>
                                <div className="text-xs text-neutral-600">81.7 m²</div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* 重點說明 */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4">
                        <div className="text-2xl mb-2">✅</div>
                        <h5 className="font-bold text-emerald-700 mb-1">場地好找</h5>
                        <p className="text-sm text-neutral-600">
                            匹克球場只需網球場的 1/4 空間，羽球場也能直接使用
                        </p>
                    </div>
                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4">
                        <div className="text-2xl mb-2">⚡</div>
                        <h5 className="font-bold text-emerald-700 mb-1">移動距離短</h5>
                        <p className="text-sm text-neutral-600">
                            球場小代表跑動距離短，體力消耗較低，適合長時間遊戲
                        </p>
                    </div>
                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4">
                        <div className="text-2xl mb-2">🥒</div>
                        <h5 className="font-bold text-emerald-700 mb-1">獨特廚房區</h5>
                        <p className="text-sm text-neutral-600">
                            網前 2.13 公尺禁止截擊，增加戰術深度與趣味性
                        </p>
                    </div>
                </div>
            </GlassCard>

            {/* 常見問題 FAQ */}
            <GlassCard variant="light" size="lg">
                <h3 className="text-2xl font-black text-neutral-900 mb-6 text-center">
                    💬 常見問題
                </h3>
                <p className="text-center text-neutral-600 mb-8">
                    關於匹克球與其他球拍運動的關係
                </p>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <button
                                onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                                className="w-full text-left bg-neutral-50 hover:bg-neutral-100 rounded-xl p-6 transition-all"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start space-x-4 flex-1">
                                        <span className="text-3xl flex-shrink-0">{faq.icon}</span>
                                        <div className="flex-1">
                                            <h4 className="text-lg font-bold text-neutral-900 mb-1">
                                                {faq.question}
                                            </h4>
                                            <AnimatePresence>
                                                {expandedFAQ === index && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        transition={{ duration: 0.3 }}
                                                        className="mt-4 text-sm text-neutral-700 leading-relaxed whitespace-pre-line"
                                                    >
                                                        {faq.answer}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                    <motion.div
                                        animate={{ rotate: expandedFAQ === index ? 180 : 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="text-2xl text-neutral-400 flex-shrink-0 ml-4"
                                    >
                                        ▼
                                    </motion.div>
                                </div>
                            </button>
                        </motion.div>
                    ))}
                </div>
            </GlassCard>
        </div>
    );
};

export default SportComparison;
