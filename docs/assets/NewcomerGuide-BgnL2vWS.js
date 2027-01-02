import{j as e}from"./vendor-three-fiber-W1DDNHUy.js";import{r as c,L as m}from"./vendor-react-BVxit8Ub.js";import{u,R as r,S as b}from"./index-nObfrrKP.js";import{Q as j}from"./QaList-DDzfmlo6.js";import{P as f}from"./PageHero-CANCcl9p.js";import"./vendor-three-core-CsNT9nIR.js";import"./vendor-three-drei-DWvPtVtg.js";import"./vendor-framer-Cbk5_WXC.js";import"./vendor-lenis-BbENNM21.js";const x=[{name:"先玩玩看",paddle:1500,ball:300,court:0,desc:"入門拍，打免費的公園球場。"},{name:"每週固定打",paddle:4e3,ball:600,court:200,desc:"碳纖維球拍，常租室內場。"},{name:"準備比賽",paddle:7500,ball:1e3,court:500,desc:"職業選手等級的球拍，常去付費球館和比賽。"}],h=[{id:"paddle",name:"球拍",color:"#E4F03F"},{id:"ball",name:"球",color:"#F26444"},{id:"court",name:"場地",color:"#7CC0E6"}],N=()=>{const[t,i]=c.useState(1),[s,a]=c.useState(2),d=x[t],l={paddle:d.paddle,ball:d.ball*12,court:d.court*s*52},g=l.paddle+l.ball+l.court;return e.jsxs("div",{className:"grid gap-x-14 gap-y-8 lg:grid-cols-[360px_1fr]",children:[e.jsxs("div",{children:[e.jsx("div",{className:"grid gap-1",role:"group","aria-label":"打法",children:x.map((n,o)=>e.jsxs("button",{type:"button","aria-pressed":o===t,onClick:()=>i(o),className:`px-5 py-4 text-left ${o===t?"bg-ball":"bg-neutral-100 hover:bg-kitchen-light"}`,children:[e.jsx("span",{className:"block font-round text-[24px] leading-tight",children:n.name}),e.jsx("span",{className:"mt-0.5 block",children:n.desc})]},n.name))}),e.jsxs("label",{className:"mt-6 block",children:[e.jsxs("span",{className:"font-round text-[22px]",children:["一週打 ",s," 次"]}),e.jsx("input",{type:"range",min:1,max:7,value:s,onChange:n=>a(+n.target.value),className:"ball-range w-full"})]})]}),e.jsxs("div",{className:"self-end",children:[e.jsxs("p",{"aria-live":"polite",className:"font-round text-[clamp(52px,14vw,112px)] leading-none tabular-nums tracking-[-0.02em]",children:[g.toLocaleString()," ",e.jsx("span",{className:"text-[0.4em]",children:"元"})]}),e.jsx("div",{className:"mt-6 flex h-[76px] border-[4px] border-ink","aria-hidden":!0,children:h.map(n=>e.jsx("span",{className:"h-full transition-[flex-grow] duration-300",style:{background:n.color,flexGrow:l[n.id],flexBasis:0}},n.id))}),e.jsx("dl",{className:"mt-4 flex flex-wrap gap-x-8 gap-y-3",children:h.map(n=>e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsxs("dt",{className:"flex items-center gap-2.5 text-[17px]",children:[e.jsx("span",{"aria-hidden":!0,className:"h-5 w-5 rounded-full border-[3px] border-ink",style:{background:n.color}}),n.name]}),e.jsx("dd",{className:"text-[17px] font-bold tabular-nums",children:l[n.id]?`${l[n.id].toLocaleString()} 元`:"免費"})]},n.id))}),e.jsxs("p",{className:"mt-4 text-[15px]",children:["概算：球拍用一年，場地一次 ",d.court||0," 元。大部分人花最多的是場地，找免費球場最省。"]})]})]})},w=[{question:"會打網球的人，學匹克球會比較快嗎？",answer:`會的！網球選手通常能快速上手匹克球，因為：

✅ **擊球技巧相似**：正手、反手、截擊等基本動作都能轉移
✅ **戰術思維**：對球路、落點、節奏的理解可以直接應用
✅ **場地感覺**：對球場空間、站位的認知有幫助

⚠️ **需要調整的地方**：
• 匹克球拍更輕，需要調整力道
• 廚房區規則是全新的概念
• 球速較慢，需要更多耐心
• 發球必須下手（網球可以上手）

💡 **建議**：網球選手通常 2-3 次練習就能掌握基本技巧，但要精通匹克球的獨特戰術（特別是小球對拉）還需要時間。`,icon:"🎾"},{question:"會打羽球的人，學匹克球會比較快嗎？",answer:`會的！羽球選手也有很多優勢：

✅ **反應速度**：羽球訓練出的快速反應在匹克球很有用
✅ **手腕控制**：羽球的手腕技巧可以幫助控制球的旋轉
✅ **網前技術**：羽球的網前小球經驗對匹克球很有幫助
✅ **步法靈活**：羽球的快速移動能力是優勢

⚠️ **需要調整的地方**：
• 匹克球拍比羽球拍重很多（3倍）
• 球不能落地前擊球（羽球規則）
• 力量控制要重新學習
• 球場雖然大小相同，但戰術完全不同

💡 **建議**：羽球選手的網前技巧在匹克球非常吃香，特別是在廚房區的小球對拉。通常 3-4 次練習就能適應。`,icon:"🏸"},{question:"完全沒打過球拍運動的人，學匹克球會很難嗎？",answer:`完全不會！匹克球就是為初學者設計的：

✅ **最容易上手的球拍運動**：
• 球場小，不需要跑太多
• 球速慢，有時間反應
• 規則簡單，容易理解
• 下手發球，不需要高難度動作

✅ **第一次打球就能對打**：
• 大部分人第一次就能打來回
• 不需要特殊體能或技巧
• 失誤率低，成就感高

✅ **社交性強**：
• 雙打為主，有隊友支援
• 球友通常很友善，願意教學
• 不同水平的人也能一起玩

💡 **建議**：完全新手通常 1-2 次練習就能享受比賽樂趣，這是匹克球最大的優勢！`,icon:"🌟"},{question:"匹克球和網球、羽球最大的差異是什麼？",answer:`匹克球有三個獨特之處：

🥒 **1. 廚房區（Non-Volley Zone）**
• 網前 2.13 公尺禁止截擊
• 這是匹克球獨有的規則
• 創造出獨特的「小球對拉」戰術
• 讓比賽更注重技巧而非力量

⚡ **2. 雙跳規則（Two-Bounce Rule）**
• 發球和接發球都必須落地彈跳
• 減少發球優勢
• 讓回合更長、更精彩

🎯 **3. 只有發球方能得分**
• 接發球方不能得分
• 增加戰術深度
• 比賽節奏更緊湊

💡 **結論**：這些獨特規則讓匹克球成為一項全新的運動，不只是「小網球」或「慢羽球」！`,icon:"🎯"}],v=[{name:"匹克球",w:13.41,h:6.1,zone:2.13,color:"#1F5FAE",line:"13.4 × 6.1 公尺"},{name:"羽球",w:13.4,h:6.1,zone:1.98,color:"#2C7A57",line:"13.4 × 6.1 公尺"},{name:"網球",w:23.77,h:10.97,zone:6.4,color:"#D9502F",line:"23.8 × 11 公尺"}],k=[{name:"球",v:["有洞的塑膠球","羽毛球","有毛的橡膠球"]},{name:"拍子",v:["200 到 250 公克，沒有線","70 到 100 公克","250 到 350 公克"]},{name:"發球",v:["從腰部以下打","從腰部以下打","可以過頭打"]},{name:"特別的規則",v:["網前 2.1 公尺內不能打沒落地的球","球落地就輸","最多彈一下"]}],y=w.map(t=>({q:t.question,a:t.answer.replace(/[\p{Extended_Pictographic}\uFE0F]\s*/gu,"").replace(/\*\*/g,"").trim()})),$=()=>e.jsxs("div",{children:[e.jsx("div",{className:"grid grid-cols-3 items-end gap-3 md:gap-8",children:v.map(t=>e.jsxs("div",{children:[e.jsx("svg",{viewBox:"0 0 11.4 24.2",className:"mx-auto block w-full max-w-[230px]",role:"img","aria-label":`${t.name}場 ${t.line}`,children:e.jsxs("g",{transform:`translate(${(11.4-t.h)/2} ${24-t.w})`,children:[e.jsx("rect",{width:t.h,height:t.w,fill:t.color}),t.name==="匹克球"&&e.jsx("rect",{y:t.w/2-t.zone,width:t.h,height:t.zone*2,fill:"#7CC0E6"}),e.jsxs("g",{stroke:"#fff",strokeWidth:.16,fill:"none",children:[e.jsx("path",{d:`M0 ${t.w/2-t.zone}H${t.h}M0 ${t.w/2+t.zone}H${t.h}`}),e.jsx("path",{d:t.name==="網球"?`M${t.h/2} ${t.w/2-t.zone}V${t.w/2+t.zone}M1.37 0V${t.w}M${t.h-1.37} 0V${t.w}`:`M${t.h/2} 0V${t.w/2-t.zone}M${t.h/2} ${t.w/2+t.zone}V${t.w}`})]}),e.jsx("path",{d:`M-0.3 ${t.w/2}H${t.h+.3}`,stroke:"#10263D",strokeWidth:.3})]})}),e.jsx("h3",{className:"mt-4 text-center font-round text-[24px] leading-tight md:text-[32px]",children:t.name}),e.jsx("p",{className:"text-center",children:t.line})]},t.name))}),e.jsx("dl",{className:"mt-10 border-t-[3px] border-ink",children:k.map(t=>e.jsxs("div",{className:"border-b border-neutral-300 py-4",children:[e.jsx("dt",{className:"font-round text-xl",children:t.name}),e.jsx("dd",{className:"mt-1.5 grid grid-cols-3 gap-3 leading-relaxed md:gap-8 md:text-center md:text-[17px]",children:t.v.map((i,s)=>e.jsx("span",{className:s===0?"font-bold":"",children:i},s))})]},t.name))}),e.jsx("div",{className:"mt-14",children:e.jsx(j,{items:y,title:"換過來會不會很難"})})]}),p=[{id:"racket",name:"打過羽球、網球",text:"拿拍子的感覺、截擊和殺球的觀念都用得上。要重新學的是「輕」：網前的軟球才是勝負關鍵。",to:"/techniques/dink",cta:"先看軟球怎麼打"},{id:"zero",name:"沒打過任何球",text:"發球是下手發，球速也慢，第一堂課通常就能來回對打。先搞懂廚房和雙彈跳兩條規則就夠了。",to:r.RULES,cta:"在球場上看規則"},{id:"knee",name:"擔心膝蓋",text:"場地只有羽球雙打場那麼大，衝刺距離短。側向移動還是多，鞋子要穿有側向支撐的室內球鞋。",to:"/articles/2026-best-pickleball-shoes",cta:"球鞋怎麼挑"},{id:"family",name:"想帶家人一起",text:"雙打是主流，大人小孩可以搭同一隊。球是塑膠的，打到也不太痛。",to:"/courts/free",cta:"找免費球場"}],S=[{title:"找一座有出借球拍的球場",desc:"先不用買，打過再決定。",to:r.COURTS,cta:"球場地圖"},{title:"穿室內球鞋、帶水",desc:"慢跑鞋側滑容易翻腳踝。",to:"/articles/2026-best-pickleball-shoes",cta:"球鞋怎麼挑"},{title:"記住兩條規則",desc:"廚房裡不能截擊；發球後雙方都要讓球先彈一次。",to:r.RULES,cta:"看規則"},{title:"打到第三次，再買自己的拍",desc:"那時候你就知道自己喜歡輕的還是有力的。",to:r.EQUIPMENT,cta:"挑拍小測驗"}],A=()=>{u();const[t,i]=c.useState("zero"),s=p.find(a=>a.id===t);return e.jsxs("div",{className:"bg-white",children:[e.jsx(b,{page:"newcomer"}),e.jsx(f,{title:"匹克球新手懶人包",lead:"第一次打要準備什麼、花多少錢、會不會很難。看完就可以去球場。"}),e.jsxs("section",{className:"container mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 md:gap-14 md:py-16","aria-labelledby":"who",children:[e.jsxs("div",{children:[e.jsx("h2",{id:"who",className:"font-round text-[32px] leading-tight",children:"你比較像哪一種？"}),e.jsx("div",{className:"mt-5 grid grid-cols-2 gap-1 bg-white",children:p.map(a=>e.jsx("button",{type:"button","aria-pressed":t===a.id,onClick:()=>i(a.id),className:`flex h-28 items-end p-4 text-left font-round text-xl leading-tight transition-colors sm:h-32 sm:text-2xl ${t===a.id?"bg-ball":"bg-deck text-white hover:bg-deck-light"}`,children:a.name},a.id))})]}),e.jsxs("div",{className:"self-end","aria-live":"polite",children:[e.jsx("p",{className:"text-xl leading-relaxed",children:s.text}),e.jsx(m,{to:s.to,className:"mt-5 inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck",children:s.cta})]})]}),e.jsx("section",{className:"bg-kitchen-light","aria-labelledby":"first-day",children:e.jsxs("div",{className:"container mx-auto max-w-6xl px-4 py-12 md:py-16",children:[e.jsx("h2",{id:"first-day",className:"font-round text-[32px] leading-tight",children:"第一次上場，照這個順序"}),e.jsxs("ol",{className:"relative mt-8 grid gap-8 border-l-4 border-ink pl-7 md:grid-cols-4 md:gap-6 md:border-l-0 md:pl-0 md:pt-24",children:[e.jsx("svg",{viewBox:"0 0 400 80",preserveAspectRatio:"none",className:"absolute inset-x-0 top-0 hidden h-24 w-full md:block","aria-hidden":!0,children:e.jsx("path",{d:"M4,76Q52,-46 104,76Q152,-46 204,76Q252,-46 304,76Q350,-20 398,20",fill:"none",stroke:"#10263D",strokeWidth:"3",strokeDasharray:"1 8",strokeLinecap:"round",vectorEffect:"non-scaling-stroke"})}),S.map(a=>e.jsxs("li",{className:"relative",children:[e.jsx("span",{"aria-hidden":!0,className:"absolute -left-[41px] top-0 h-6 w-6 rounded-full border-[3px] border-ink bg-ball md:-top-3 md:left-0"}),e.jsx("h3",{className:"text-xl font-bold leading-snug md:mt-6",children:a.title}),e.jsx("p",{className:"mt-1.5 leading-relaxed",children:a.desc}),e.jsx(m,{to:a.to,className:"mt-1 inline-flex min-h-10 items-center font-bold underline decoration-2 underline-offset-4",children:a.cta})]},a.title))]})]})}),e.jsxs("section",{className:"container mx-auto max-w-6xl px-4 py-12 md:py-16","aria-labelledby":"cost",children:[e.jsx("h2",{id:"cost",className:"font-round text-[32px] leading-tight",children:"一年大概要花多少"}),e.jsx("div",{className:"mt-6",children:e.jsx(N,{})})]}),e.jsx("section",{className:"border-t-4 border-kitchen-light","aria-labelledby":"compare",children:e.jsxs("div",{className:"container mx-auto max-w-6xl px-4 py-12 md:py-16",children:[e.jsx("h2",{id:"compare",className:"font-round text-[32px] leading-tight",children:"跟網球、羽球差在哪"}),e.jsx("div",{className:"mt-6",children:e.jsx($,{})})]})})]})};export{A as default};
//# sourceMappingURL=NewcomerGuide-BgnL2vWS.js.map
