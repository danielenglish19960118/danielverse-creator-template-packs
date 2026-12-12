import { MarkdownView, Modal, Notice, Plugin, PluginSettingTab, Setting } from "obsidian";
import type { App, Editor, SettingDefinitionItem } from "obsidian";

const TEMPLATES = [
  {
    "id": "a-kinetic-word",
    "pack": "A",
    "category": "動態重點字卡",
    "type": "kinetic",
    "nameZh": "單字彈出字卡",
    "nameEn": "Kinetic Word Pop",
    "description": "強調單字/術語，逐字彈出，含音效預留位",
    "animation": "pop",
    "fields": {
      "title": "核心觀念",
      "body": "一句話，讓觀眾記住你",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "a-kinetic-quote",
    "pack": "A",
    "category": "動態重點字卡",
    "type": "kinetic",
    "nameZh": "金句重點字卡",
    "nameEn": "Kinetic Quote",
    "description": "金句逐行浮現，關鍵詞上色",
    "animation": "rise",
    "fields": {
      "title": "核心觀念",
      "body": "一句話，讓觀眾記住你",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "a-kinetic-concept",
    "pack": "A",
    "category": "動態重點字卡",
    "type": "kinetic",
    "nameZh": "核心觀念字卡",
    "nameEn": "Core Concept Card",
    "description": "一個觀念一句話講完",
    "animation": "pop",
    "fields": {
      "title": "核心觀念",
      "body": "一句話，讓觀眾記住你",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "a-kinetic-number",
    "pack": "A",
    "category": "動態重點字卡",
    "type": "kinetic",
    "nameZh": "數字衝擊字卡",
    "nameEn": "Big Number Reveal",
    "description": "大數字計數登場",
    "animation": "count",
    "fields": {
      "title": "核心觀念",
      "body": "一句話，讓觀眾記住你",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "a-kinetic-term-en",
    "pack": "A",
    "category": "動態重點字卡",
    "type": "kinetic",
    "nameZh": "英語單字卡",
    "nameEn": "English Vocab Card",
    "description": "單字+音標感排版+例句，適合英語教學",
    "animation": "flip",
    "fields": {
      "title": "核心觀念",
      "body": "一句話，讓觀眾記住你",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "a-compare-before-after",
    "pack": "A",
    "category": "對比與步驟",
    "type": "comparison",
    "nameZh": "Before vs After 對比",
    "nameEn": "Before vs After",
    "description": "左右對比，舊方法 vs 新方法",
    "animation": "slide",
    "fields": {
      "title": "Before vs After 對比",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "leftTitle": "Before｜之前",
      "leftBody": "舊方法：慢、亂、容易放棄",
      "rightTitle": "After｜之後",
      "rightBody": "新方法：快、清楚、留得住觀眾"
    }
  },
  {
    "id": "a-compare-myth-fact",
    "pack": "A",
    "category": "對比與步驟",
    "type": "comparison",
    "nameZh": "迷思 vs 事實",
    "nameEn": "Myth vs Fact",
    "description": "破除迷思對照表",
    "animation": "slide",
    "fields": {
      "title": "迷思 vs 事實",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "leftTitle": "Before｜之前",
      "leftBody": "舊方法：慢、亂、容易放棄",
      "rightTitle": "After｜之後",
      "rightBody": "新方法：快、清楚、留得住觀眾"
    }
  },
  {
    "id": "a-compare-two-options",
    "pack": "A",
    "category": "對比與步驟",
    "type": "comparison",
    "nameZh": "雙方案對比",
    "nameEn": "Two Options Compare",
    "description": "A 方案 vs B 方案優缺點",
    "animation": "slide",
    "fields": {
      "title": "雙方案對比",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "leftTitle": "Before｜之前",
      "leftBody": "舊方法：慢、亂、容易放棄",
      "rightTitle": "After｜之後",
      "rightBody": "新方法：快、清楚、留得住觀眾"
    }
  },
  {
    "id": "a-compare-wrong-right",
    "pack": "A",
    "category": "對比與步驟",
    "type": "comparison",
    "nameZh": "錯誤 vs 正確示範",
    "nameEn": "Wrong vs Right",
    "description": "教學糾錯對比",
    "animation": "shake-check",
    "fields": {
      "title": "錯誤 vs 正確示範",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "leftTitle": "Before｜之前",
      "leftBody": "舊方法：慢、亂、容易放棄",
      "rightTitle": "After｜之後",
      "rightBody": "新方法：快、清楚、留得住觀眾"
    }
  },
  {
    "id": "a-steps-3",
    "pack": "A",
    "category": "對比與步驟",
    "type": "steps",
    "nameZh": "3 步驟拆解",
    "nameEn": "3-Step Breakdown",
    "description": "三步驟依序點亮",
    "animation": "stagger",
    "fields": {
      "title": "3 步驟拆解",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "items": [
        "第一步：先講結論",
        "第二步：拆解做法",
        "第三步：給範例並收尾"
      ]
    }
  },
  {
    "id": "a-steps-5",
    "pack": "A",
    "category": "對比與步驟",
    "type": "steps",
    "nameZh": "5 步驟流程",
    "nameEn": "5-Step Process",
    "description": "五步驟流程圖",
    "animation": "stagger",
    "fields": {
      "title": "5 步驟流程",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "items": [
        "第一步：先講結論",
        "第二步：拆解做法",
        "第三步：給範例並收尾"
      ]
    }
  },
  {
    "id": "a-checklist",
    "pack": "A",
    "category": "對比與步驟",
    "type": "checklist",
    "nameZh": "重點清單打勾",
    "nameEn": "Checklist Tick",
    "description": "清單逐項打勾動畫",
    "animation": "tick",
    "fields": {
      "title": "重點清單打勾",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "items": [
        "第一步：先講結論",
        "第二步：拆解做法",
        "第三步：給範例並收尾"
      ]
    }
  },
  {
    "id": "a-checklist-recap",
    "pack": "A",
    "category": "對比與步驟",
    "type": "checklist",
    "nameZh": "本集重點回顧",
    "nameEn": "Episode Recap Checklist",
    "description": "影片結尾回顧清單",
    "animation": "tick",
    "fields": {
      "title": "本集重點回顧",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "items": [
        "第一步：先講結論",
        "第二步：拆解做法",
        "第三步：給範例並收尾"
      ]
    }
  },
  {
    "id": "a-mockup-browser",
    "pack": "A",
    "category": "螢幕錄影外框",
    "type": "mockup",
    "nameZh": "瀏覽器外框",
    "nameEn": "Browser Mockup Frame",
    "description": "螢幕錄影加瀏覽器圓角陰影外框",
    "animation": "zoom",
    "fields": {
      "title": "瀏覽器外框",
      "body": "把螢幕錄影或截圖放在這裡",
      "accent": "#f59e0b",
      "url": "your-product.com"
    }
  },
  {
    "id": "a-mockup-app",
    "pack": "A",
    "category": "螢幕錄影外框",
    "type": "mockup",
    "nameZh": "App 手機外框",
    "nameEn": "App Phone Frame",
    "description": "手機 App 展示外框",
    "animation": "zoom",
    "fields": {
      "title": "App 手機外框",
      "body": "把螢幕錄影或截圖放在這裡",
      "accent": "#f59e0b",
      "url": "your-product.com"
    }
  },
  {
    "id": "a-mockup-zoom-callout",
    "pack": "A",
    "category": "螢幕錄影外框",
    "type": "mockup",
    "nameZh": "游標點擊放大",
    "nameEn": "Cursor Zoom Callout",
    "description": "點擊位置放大標註",
    "animation": "callout",
    "fields": {
      "title": "游標點擊放大",
      "body": "把螢幕錄影或截圖放在這裡",
      "accent": "#f59e0b",
      "url": "your-product.com"
    }
  },
  {
    "id": "a-mockup-dashboard",
    "pack": "A",
    "category": "螢幕錄影外框",
    "type": "mockup",
    "nameZh": "SaaS 儀表板外框",
    "nameEn": "SaaS Dashboard Frame",
    "description": "產品功能展示外框+標籤",
    "animation": "zoom",
    "fields": {
      "title": "SaaS 儀表板外框",
      "body": "把螢幕錄影或截圖放在這裡",
      "accent": "#f59e0b",
      "url": "your-product.com"
    }
  },
  {
    "id": "a-mockup-feature-tag",
    "pack": "A",
    "category": "螢幕錄影外框",
    "type": "mockup",
    "nameZh": "功能標籤外框",
    "nameEn": "Feature Tag Frame",
    "description": "畫面+功能賣點標籤",
    "animation": "callout",
    "fields": {
      "title": "功能標籤外框",
      "body": "把螢幕錄影或截圖放在這裡",
      "accent": "#f59e0b",
      "url": "your-product.com"
    }
  },
  {
    "id": "b-hook-contrast",
    "pack": "B",
    "category": "前3秒鉤子",
    "type": "hook",
    "nameZh": "高對比鉤子標題",
    "nameEn": "High-Contrast Hook",
    "description": "前3秒大標題抓住眼球",
    "animation": "slam",
    "fields": {
      "title": "停！先看完這 3 秒",
      "body": "你一直做錯的那一步，今天一次講清楚",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-hook-highlighter",
    "pack": "B",
    "category": "前3秒鉤子",
    "type": "hook",
    "nameZh": "螢光筆劃線鉤子",
    "nameEn": "Highlighter Hook",
    "description": "螢光筆劃過關鍵字",
    "animation": "highlight",
    "fields": {
      "title": "停！先看完這 3 秒",
      "body": "你一直做錯的那一步，今天一次講清楚",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-hook-magnifier",
    "pack": "B",
    "category": "前3秒鉤子",
    "type": "hook",
    "nameZh": "放大鏡聚焦鉤子",
    "nameEn": "Magnifier Focus Hook",
    "description": "放大聚焦重點",
    "animation": "zoom",
    "fields": {
      "title": "停！先看完這 3 秒",
      "body": "你一直做錯的那一步，今天一次講清楚",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-hook-question",
    "pack": "B",
    "category": "前3秒鉤子",
    "type": "hook",
    "nameZh": "提問式鉤子",
    "nameEn": "Question Hook",
    "description": "你還在...嗎？提問開場",
    "animation": "pop",
    "fields": {
      "title": "停！先看完這 3 秒",
      "body": "你一直做錯的那一步，今天一次講清楚",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-hook-number",
    "pack": "B",
    "category": "前3秒鉤子",
    "type": "hook",
    "nameZh": "數字清單鉤子",
    "nameEn": "Number List Hook",
    "description": "3個方法/5個錯誤數字鉤子",
    "animation": "count",
    "fields": {
      "title": "停！先看完這 3 秒",
      "body": "你一直做錯的那一步，今天一次講清楚",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-hook-warning",
    "pack": "B",
    "category": "前3秒鉤子",
    "type": "hook",
    "nameZh": "警告式鉤子",
    "nameEn": "Warning Hook",
    "description": "千萬不要這樣做",
    "animation": "shake",
    "fields": {
      "title": "停！先看完這 3 秒",
      "body": "你一直做錯的那一步，今天一次講清楚",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-hook-result",
    "pack": "B",
    "category": "前3秒鉤子",
    "type": "hook",
    "nameZh": "結果先行鉤子",
    "nameEn": "Result-First Hook",
    "description": "先秀成果再講方法",
    "animation": "rise",
    "fields": {
      "title": "停！先看完這 3 秒",
      "body": "你一直做錯的那一步，今天一次講清楚",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-hook-subtitle",
    "pack": "B",
    "category": "前3秒鉤子",
    "type": "hook",
    "nameZh": "逐字字幕鉤子",
    "nameEn": "Word-by-Word Subtitle",
    "description": "口播逐字上字幕感",
    "animation": "stagger",
    "fields": {
      "title": "停！先看完這 3 秒",
      "body": "你一直做錯的那一步，今天一次講清楚",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-badge-note",
    "pack": "B",
    "category": "彈窗提示",
    "type": "badge",
    "nameZh": "重點筆記彈窗",
    "nameEn": "Key Note Badge",
    "description": "重點筆記小彈窗",
    "animation": "pop",
    "fields": {
      "title": "📌 重點筆記",
      "body": "截圖收藏這一頁",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-badge-wrong-right",
    "pack": "B",
    "category": "彈窗提示",
    "type": "badge",
    "nameZh": "錯誤❌正確✅彈窗",
    "nameEn": "Wrong vs Right Badge",
    "description": "錯誤示範 vs 正確做法",
    "animation": "pop",
    "fields": {
      "title": "📌 重點筆記",
      "body": "截圖收藏這一頁",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-badge-progress",
    "pack": "B",
    "category": "彈窗提示",
    "type": "progress",
    "nameZh": "進度條提示",
    "nameEn": "Progress Bar",
    "description": "影片進度/步驟進度條",
    "animation": "progress",
    "fields": {
      "title": "進度條提示",
      "body": "進度 68% — 快完成了",
      "accent": "#f59e0b",
      "percent": 68
    }
  },
  {
    "id": "b-badge-tip",
    "pack": "B",
    "category": "彈窗提示",
    "type": "badge",
    "nameZh": "小技巧彈窗",
    "nameEn": "Pro Tip Badge",
    "description": "Pro Tip 提示",
    "animation": "pop",
    "fields": {
      "title": "📌 重點筆記",
      "body": "截圖收藏這一頁",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-badge-save",
    "pack": "B",
    "category": "彈窗提示",
    "type": "badge",
    "nameZh": "收藏提醒彈窗",
    "nameEn": "Save This Badge",
    "description": "提醒收藏/截圖",
    "animation": "pulse",
    "fields": {
      "title": "📌 重點筆記",
      "body": "截圖收藏這一頁",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-badge-comment",
    "pack": "B",
    "category": "彈窗提示",
    "type": "badge",
    "nameZh": "留言互動彈窗",
    "nameEn": "Comment Prompt Badge",
    "description": "引導留言互動",
    "animation": "pop",
    "fields": {
      "title": "📌 重點筆記",
      "body": "截圖收藏這一頁",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-badge-price",
    "pack": "B",
    "category": "彈窗提示",
    "type": "badge",
    "nameZh": "價格標籤彈窗",
    "nameEn": "Price Tag Badge",
    "description": "價格/優惠標籤",
    "animation": "slam",
    "fields": {
      "title": "📌 重點筆記",
      "body": "截圖收藏這一頁",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-badge-countdown",
    "pack": "B",
    "category": "彈窗提示",
    "type": "progress",
    "nameZh": "倒數計時彈窗",
    "nameEn": "Countdown Badge",
    "description": "倒數/限時提示",
    "animation": "progress",
    "fields": {
      "title": "倒數計時彈窗",
      "body": "進度 68% — 快完成了",
      "accent": "#f59e0b",
      "percent": 68
    }
  },
  {
    "id": "b-trans-whip",
    "pack": "B",
    "category": "轉場",
    "type": "transition",
    "nameZh": "Whip 滑動轉場",
    "nameEn": "Whip Transition",
    "description": "快速滑動切換預覽",
    "animation": "whip",
    "fields": {
      "title": "下一段 →",
      "body": "轉場預覽：套在剪輯點上（HTML/CSS 動畫版）",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-trans-zoom-in",
    "pack": "B",
    "category": "轉場",
    "type": "transition",
    "nameZh": "Zoom In 推近轉場",
    "nameEn": "Zoom-In Transition",
    "description": "推近切換",
    "animation": "zoom",
    "fields": {
      "title": "下一段 →",
      "body": "轉場預覽：套在剪輯點上（HTML/CSS 動畫版）",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-trans-zoom-out",
    "pack": "B",
    "category": "轉場",
    "type": "transition",
    "nameZh": "Zoom Out 拉遠轉場",
    "nameEn": "Zoom-Out Transition",
    "description": "拉遠切換",
    "animation": "zoom-out",
    "fields": {
      "title": "下一段 →",
      "body": "轉場預覽：套在剪輯點上（HTML/CSS 動畫版）",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-trans-spin",
    "pack": "B",
    "category": "轉場",
    "type": "transition",
    "nameZh": "旋轉轉場",
    "nameEn": "Spin Transition",
    "description": "輕旋轉切換",
    "animation": "spin",
    "fields": {
      "title": "下一段 →",
      "body": "轉場預覽：套在剪輯點上（HTML/CSS 動畫版）",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-trans-slide-up",
    "pack": "B",
    "category": "轉場",
    "type": "transition",
    "nameZh": "上滑轉場",
    "nameEn": "Slide-Up Transition",
    "description": "內容上滑切換",
    "animation": "slide-up",
    "fields": {
      "title": "下一段 →",
      "body": "轉場預覽：套在剪輯點上（HTML/CSS 動畫版）",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-trans-glitch",
    "pack": "B",
    "category": "轉場",
    "type": "transition",
    "nameZh": "Glitch 故障轉場",
    "nameEn": "Glitch Transition",
    "description": "故障風切換",
    "animation": "glitch",
    "fields": {
      "title": "下一段 →",
      "body": "轉場預覽：套在剪輯點上（HTML/CSS 動畫版）",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-trans-flash",
    "pack": "B",
    "category": "轉場",
    "type": "transition",
    "nameZh": "閃白轉場",
    "nameEn": "Flash Transition",
    "description": "閃白節奏點",
    "animation": "flash",
    "fields": {
      "title": "下一段 →",
      "body": "轉場預覽：套在剪輯點上（HTML/CSS 動畫版）",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "b-trans-blur",
    "pack": "B",
    "category": "轉場",
    "type": "transition",
    "nameZh": "模糊聚焦轉場",
    "nameEn": "Blur Focus Transition",
    "description": "模糊到清晰",
    "animation": "blur",
    "fields": {
      "title": "下一段 →",
      "body": "轉場預覽：套在剪輯點上（HTML/CSS 動畫版）",
      "accent": "#f59e0b"
    }
  },
  {
    "id": "c-article-highlight",
    "pack": "C",
    "category": "文章高亮",
    "type": "article",
    "nameZh": "文章螢光筆高亮",
    "nameEn": "Article Highlight Reveal",
    "description": "文章截圖+黃色高亮+微推鏡",
    "animation": "highlight",
    "fields": {
      "title": "文章螢光筆高亮",
      "body": "前文鋪陳……這句是整篇文章最重要的一句話，後文補充說明。",
      "accent": "#f59e0b",
      "source": "資料來源：範例新聞 / 報告",
      "highlight": "這句是整篇文章最重要的一句話"
    }
  },
  {
    "id": "c-article-news",
    "pack": "C",
    "category": "文章高亮",
    "type": "article",
    "nameZh": "新聞標題框",
    "nameEn": "News Headline Frame",
    "description": "新聞標題引用框",
    "animation": "rise",
    "fields": {
      "title": "新聞標題框",
      "body": "前文鋪陳……這句是整篇文章最重要的一句話，後文補充說明。",
      "accent": "#f59e0b",
      "source": "資料來源：範例新聞 / 報告",
      "highlight": "這句是整篇文章最重要的一句話"
    }
  },
  {
    "id": "c-article-quote",
    "pack": "C",
    "category": "文章高亮",
    "type": "article",
    "nameZh": "引言截圖框",
    "nameEn": "Quote Screenshot Frame",
    "description": "名人/報告引言框",
    "animation": "highlight",
    "fields": {
      "title": "引言截圖框",
      "body": "前文鋪陳……這句是整篇文章最重要的一句話，後文補充說明。",
      "accent": "#f59e0b",
      "source": "資料來源：範例新聞 / 報告",
      "highlight": "這句是整篇文章最重要的一句話"
    }
  },
  {
    "id": "c-article-source",
    "pack": "C",
    "category": "文章高亮",
    "type": "article",
    "nameZh": "資料來源標註框",
    "nameEn": "Source Citation Frame",
    "description": "數據來源出處標註",
    "animation": "rise",
    "fields": {
      "title": "資料來源標註框",
      "body": "前文鋪陳……這句是整篇文章最重要的一句話，後文補充說明。",
      "accent": "#f59e0b",
      "source": "資料來源：範例新聞 / 報告",
      "highlight": "這句是整篇文章最重要的一句話"
    }
  },
  {
    "id": "c-article-redact",
    "pack": "C",
    "category": "文章高亮",
    "type": "article",
    "nameZh": "重點句子揭示",
    "nameEn": "Key Sentence Reveal",
    "description": "逐句揭示重點",
    "animation": "stagger",
    "fields": {
      "title": "重點句子揭示",
      "body": "前文鋪陳……這句是整篇文章最重要的一句話，後文補充說明。",
      "accent": "#f59e0b",
      "source": "資料來源：範例新聞 / 報告",
      "highlight": "這句是整篇文章最重要的一句話"
    }
  },
  {
    "id": "c-chart-bar",
    "pack": "C",
    "category": "數據圖表",
    "type": "bar",
    "nameZh": "動態長條圖",
    "nameEn": "Animated Bar Chart",
    "description": "輸入數字自動長高",
    "animation": "grow",
    "fields": {
      "title": "動態長條圖",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "labels": [
        "2022",
        "2023",
        "2024",
        "2025",
        "2026"
      ],
      "numbers": [
        20,
        38,
        55,
        82,
        120
      ],
      "unit": ""
    }
  },
  {
    "id": "c-chart-bar-compare",
    "pack": "C",
    "category": "數據圖表",
    "type": "bar",
    "nameZh": "長條圖對比",
    "nameEn": "Bar Chart Comparison",
    "description": "多項目數值對比",
    "animation": "grow",
    "fields": {
      "title": "長條圖對比",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "labels": [
        "2022",
        "2023",
        "2024",
        "2025",
        "2026"
      ],
      "numbers": [
        20,
        38,
        55,
        82,
        120
      ],
      "unit": ""
    }
  },
  {
    "id": "c-chart-line",
    "pack": "C",
    "category": "數據圖表",
    "type": "line",
    "nameZh": "動態折線圖",
    "nameEn": "Animated Line Chart",
    "description": "趨勢折線繪製動畫",
    "animation": "draw",
    "fields": {
      "title": "動態折線圖",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "labels": [
        "2022",
        "2023",
        "2024",
        "2025",
        "2026"
      ],
      "numbers": [
        20,
        38,
        55,
        82,
        120
      ],
      "unit": ""
    }
  },
  {
    "id": "c-chart-growth",
    "pack": "C",
    "category": "數據圖表",
    "type": "line",
    "nameZh": "成長曲線圖",
    "nameEn": "Growth Curve",
    "description": "營收/用戶成長曲線",
    "animation": "draw",
    "fields": {
      "title": "成長曲線圖",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "labels": [
        "2022",
        "2023",
        "2024",
        "2025",
        "2026"
      ],
      "numbers": [
        20,
        38,
        55,
        82,
        120
      ],
      "unit": ""
    }
  },
  {
    "id": "c-chart-donut-note",
    "pack": "C",
    "category": "數據圖表",
    "type": "bar",
    "nameZh": "佔比條圖",
    "nameEn": "Share Bar Chart",
    "description": "百分比佔比條",
    "animation": "grow",
    "fields": {
      "title": "佔比條圖",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "labels": [
        "2022",
        "2023",
        "2024",
        "2025",
        "2026"
      ],
      "numbers": [
        20,
        38,
        55,
        82,
        120
      ],
      "unit": ""
    }
  },
  {
    "id": "c-chart-ranking",
    "pack": "C",
    "category": "數據圖表",
    "type": "bar",
    "nameZh": "排行榜長條圖",
    "nameEn": "Ranking Bars",
    "description": "Top N 排行榜",
    "animation": "grow",
    "fields": {
      "title": "排行榜長條圖",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "labels": [
        "2022",
        "2023",
        "2024",
        "2025",
        "2026"
      ],
      "numbers": [
        20,
        38,
        55,
        82,
        120
      ],
      "unit": ""
    }
  },
  {
    "id": "c-timeline-history",
    "pack": "C",
    "category": "時間軸",
    "type": "timeline",
    "nameZh": "歷史時間軸",
    "nameEn": "History Timeline",
    "description": "年代事件依序出現",
    "animation": "scroll",
    "fields": {
      "title": "歷史時間軸",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "items": [
        "2020｜起點：問題出現",
        "2022｜轉折：新方法誕生",
        "2024｜成長：用戶快速增加",
        "2026｜現在：成為主流"
      ]
    }
  },
  {
    "id": "c-timeline-company",
    "pack": "C",
    "category": "時間軸",
    "type": "timeline",
    "nameZh": "公司發展時間軸",
    "nameEn": "Company Timeline",
    "description": "創立到上市歷程",
    "animation": "scroll",
    "fields": {
      "title": "公司發展時間軸",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "items": [
        "2020｜起點：問題出現",
        "2022｜轉折：新方法誕生",
        "2024｜成長：用戶快速增加",
        "2026｜現在：成為主流"
      ]
    }
  },
  {
    "id": "c-timeline-event",
    "pack": "C",
    "category": "時間軸",
    "type": "timeline",
    "nameZh": "事件經過時間軸",
    "nameEn": "Event Timeline",
    "description": "新聞事件始末",
    "animation": "scroll",
    "fields": {
      "title": "事件經過時間軸",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "items": [
        "2020｜起點：問題出現",
        "2022｜轉折：新方法誕生",
        "2024｜成長：用戶快速增加",
        "2026｜現在：成為主流"
      ]
    }
  },
  {
    "id": "c-timeline-roadmap",
    "pack": "C",
    "category": "時間軸",
    "type": "timeline",
    "nameZh": "產品路線圖",
    "nameEn": "Product Roadmap Timeline",
    "description": "Roadmap 里程碑",
    "animation": "scroll",
    "fields": {
      "title": "產品路線圖",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "items": [
        "2020｜起點：問題出現",
        "2022｜轉折：新方法誕生",
        "2024｜成長：用戶快速增加",
        "2026｜現在：成為主流"
      ]
    }
  },
  {
    "id": "c-timeline-biography",
    "pack": "C",
    "category": "時間軸",
    "type": "timeline",
    "nameZh": "人物生平時間軸",
    "nameEn": "Biography Timeline",
    "description": "人物生平節點",
    "animation": "scroll",
    "fields": {
      "title": "人物生平時間軸",
      "body": "在這裡輸入你的重點內容，換成你的產品、課程或故事。",
      "accent": "#f59e0b",
      "items": [
        "2020｜起點：問題出現",
        "2022｜轉折：新方法誕生",
        "2024｜成長：用戶快速增加",
        "2026｜現在：成為主流"
      ]
    }
  }
];


interface TemplateFields {
	title?: string;
	body?: string;
	accent?: string;
	items?: string[];
	numbers?: number[];
	labels?: string[];
	percent?: number;
	unit?: string;
	source?: string;
	highlight?: string;
	url?: string;
	leftTitle?: string;
	leftBody?: string;
	rightTitle?: string;
	rightBody?: string;
}

interface CreatorTemplate {
	id: string;
	pack: string;
	category: string;
	type: string;
	nameZh: string;
	nameEn: string;
	description: string;
	animation: string;
	fields: TemplateFields;
}

interface CardData extends TemplateFields {
	template?: string;
	type: string;
	_tpl?: CreatorTemplate | null;
}

interface CreatorTemplateSettings {
	accent: string;
	speed: string;
	defaultPack: string;
}

const DEFAULT_SETTINGS: CreatorTemplateSettings = {
	accent: "#f59e0b",
	speed: "normal",
	defaultPack: "A",
};

const STORE_URL = "https://danielverse87.gumroad.com";
const CARD_TYPES = [
	"kinetic",
	"comparison",
	"steps",
	"checklist",
	"mockup",
	"hook",
	"badge",
	"progress",
	"transition",
	"article",
	"bar",
	"line",
	"timeline",
];
const ANIMATIONS = [
	"pop",
	"rise",
	"slide",
	"slide-up",
	"scroll",
	"whip",
	"zoom",
	"flash",
	"pulse",
	"slam",
	"count",
	"callout",
	"flip",
	"grow",
];

function esc(value: unknown): string {
	const text =
		typeof value === "string" ||
		typeof value === "number" ||
		typeof value === "boolean"
			? String(value)
			: "";
	return text.replace(
		/[&<>"']/g,
		(c) =>
			({
				"&": "&amp;",
				"<": "&lt;",
				">": "&gt;",
				'"': "&quot;",
				"'": "&#39;",
			})[c],
	);
}

function safeAccent(value: unknown, fallback = "#f59e0b"): string {
	return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value)
		? value
		: fallback;
}

function parseBlock(source: string): Record<string, unknown> {
	const src = (source || "").trim();
	if (src.startsWith("{")) {
		try {
			return JSON.parse(src) as Record<string, unknown>;
		} catch {
			// Fall through to key-value parsing.
		}
	}
	const out: Record<string, unknown> = {};
	for (const line of src.split(/\n/)) {
		const i = line.indexOf(":");
		if (i < 0) continue;
		const key = line.slice(0, i).trim();
		const value = line.slice(i + 1).trim();
		if (key === "items" || key === "labels") {
			out[key] = value
				.split("|")
				.map((x) => x.trim())
				.filter(Boolean);
		} else if (key === "numbers") {
			out[key] = value
				.split(/[,\s]+/)
				.map(Number)
				.filter((n) => !Number.isNaN(n));
		} else if (key === "percent") {
			out[key] = Number(value);
		} else {
			out[key] = value;
		}
	}
	return out;
}

function findTemplate(id: string): CreatorTemplate {
	return (
		(TEMPLATES as CreatorTemplate[]).find((t) => t.id === id) ||
		(TEMPLATES as CreatorTemplate[])[0]
	);
}

function merged(data: Record<string, unknown>): CardData {
	const tpl =
		typeof data.template === "string" ? findTemplate(data.template) : null;
	const base: TemplateFields = tpl
		? (JSON.parse(JSON.stringify(tpl.fields)) as TemplateFields)
		: {};
	const out = Object.assign(base, data) as unknown as CardData;
	const requestedType =
		typeof data.type === "string" ? data.type : tpl?.type || "kinetic";
	out.type = CARD_TYPES.includes(requestedType) ? requestedType : "kinetic";
	out._tpl = tpl;
	return out;
}

/**
 * Render a card into the note using safe DOM construction only.
 * All user-entered text reaches the page as text nodes.
 */
function renderCard(el: HTMLElement, d: CardData, accent: string): void {
	const a = safeAccent(d.accent, safeAccent(accent));
	const anim =
		d._tpl && ANIMATIONS.includes(d._tpl.animation)
			? d._tpl.animation
			: "pop";
	const card = el.createDiv({
		cls: `ctp-card ctp-type-${d.type} ctp-anim-${anim}`,
	});
	card.style.setProperty("--ctp-accent", a);
	const title = d.title || "";
	const body = d.body || "";

	if (d.type === "comparison") {
		const wrap = card.createDiv({ cls: "ctp-compare" });
		const left = wrap.createDiv({ cls: "ctp-side ctp-left" });
		left.createEl("h4", { text: d.leftTitle || "Before" });
		left.createEl("p", { text: d.leftBody || "" });
		wrap.createDiv({ cls: "ctp-vs", text: "VS" });
		const right = wrap.createDiv({ cls: "ctp-side ctp-right" });
		right.createEl("h4", { text: d.rightTitle || "After" });
		right.createEl("p", { text: d.rightBody || "" });
	} else if (
		d.type === "steps" ||
		d.type === "checklist" ||
		d.type === "timeline"
	) {
		card.createEl("h3", { text: title });
		const list = card.createEl("ol", { cls: `ctp-list ctp-${d.type}` });
		(d.items || []).forEach((item, i) => {
			const li = list.createEl("li");
			li.style.animationDelay = `${i * 0.35}s`;
			li.createSpan({
				cls: "ctp-mark",
				text: d.type === "checklist" ? "✓" : String(i + 1),
			});
			li.appendText(String(item));
		});
	} else if (d.type === "mockup") {
		const mock = card.createDiv({ cls: "ctp-mockup" });
		const bar = mock.createDiv({ cls: "ctp-mock-bar" });
		bar.createSpan();
		bar.createSpan();
		bar.createSpan();
		bar.createEl("em", { text: d.url || "your-product.com" });
		const mockBody = mock.createDiv({ cls: "ctp-mock-body" });
		mockBody.appendText(`🖥️ ${body}`);
		mockBody.createDiv({ cls: "ctp-cursor", text: "↖" });
		mockBody.createDiv({ cls: "ctp-callout", text: title });
	} else if (d.type === "progress") {
		const p = Math.max(0, Math.min(100, Number(d.percent) || 0));
		card.createEl("h3", { text: title });
		const track = card.createDiv({ cls: "ctp-progress" });
		const fill = track.createDiv();
		fill.style.width = `${p}%`;
		card.createEl("p", { text: body || `${p}%` });
	} else if (d.type === "article") {
		const article = card.createDiv({ cls: "ctp-article" });
		article.createDiv({ cls: "ctp-source", text: d.source || "" });
		article.createEl("h3", { text: title });
		const p = article.createEl("p");
		if (d.highlight && body.includes(d.highlight)) {
			const [before, ...rest] = body.split(d.highlight);
			p.appendText(before);
			p.createEl("mark", { text: d.highlight });
			p.appendText(rest.join(d.highlight));
		} else {
			p.setText(body);
		}
	} else if (d.type === "bar") {
		const nums = d.numbers || [];
		const labels = d.labels || [];
		const max = Math.max(...nums, 1);
		card.createEl("h3", { text: title });
		const bars = card.createDiv({ cls: "ctp-bars" });
		nums.forEach((n, i) => {
			const wrap = bars.createDiv({ cls: "ctp-bar-wrap" });
			const barEl = wrap.createDiv({ cls: "ctp-bar" });
			barEl.style.height = `${Math.round((n / max) * 160)}px`;
			barEl.style.animationDelay = `${i * 0.15}s`;
			barEl.createSpan({ text: `${n}${d.unit || ""}` });
			wrap.createEl("label", { text: labels[i] || "" });
		});
		card.createEl("p", { text: body });
	} else if (d.type === "line") {
		const nums = d.numbers || [];
		const labels = d.labels || [];
		const max = Math.max(...nums, 1);
		const min = Math.min(...nums, 0);
		card.createEl("h3", { text: title });
		const svg = card.createSvg("svg", {
			cls: "ctp-line",
			attr: { viewBox: "0 0 600 200", preserveAspectRatio: "none" },
		});
		const polyline = svg.createSvg("polyline");
		polyline.setAttribute(
			"points",
			nums
				.map(
					(n, i) =>
						`${nums.length < 2 ? 20 : (i / (nums.length - 1)) * 560 + 20},${180 - ((n - min) / (max - min || 1)) * 150}`,
				)
				.join(" "),
		);
		const labelRow = card.createDiv({ cls: "ctp-labels" });
		labels.forEach((label) => labelRow.createSpan({ text: label }));
		card.createEl("p", { text: body });
	} else if (d.type === "hook") {
		const hook = card.createDiv({ cls: "ctp-hook" });
		hook.createEl("h2", { text: title });
		hook.createEl("p", { text: body });
	} else if (d.type === "badge") {
		const badge = card.createDiv({ cls: "ctp-badge" });
		badge.createEl("strong", { text: title });
		badge.createSpan({ text: body });
	} else if (d.type === "transition") {
		const transition = card.createDiv({ cls: "ctp-transition" });
		transition.createEl("h2", { text: title });
		transition.createEl("p", { text: body });
	} else {
		const kinetic = card.createDiv({ cls: "ctp-kinetic" });
		const h2 = kinetic.createEl("h2");
		[...title].forEach((ch, i) => {
			const span = h2.createSpan({ text: ch });
			span.style.animationDelay = `${i * 0.06}s`;
		});
		kinetic.createEl("p", { text: body });
		kinetic.createEl("small", {
			text: "🔊 音效預留位 / sound placeholder",
		});
	}
}

/**
 * Build standalone HTML for copy/export. This string is never assigned
 * to the DOM; every user-entered value is escaped.
 */
function cardHTML(d: CardData, accent: string): string {
	const a = safeAccent(d.accent, safeAccent(accent));
	const title = esc(d.title || "");
	const body = esc(d.body || "");
	let inner = "";
	if (d.type === "comparison") {
		inner = `<div class="ctp-compare"><div class="ctp-side ctp-left"><h4>${esc(d.leftTitle || "Before")}</h4><p>${esc(d.leftBody || "")}</p></div><div class="ctp-vs">VS</div><div class="ctp-side ctp-right"><h4>${esc(d.rightTitle || "After")}</h4><p>${esc(d.rightBody || "")}</p></div></div>`;
	} else if (
		d.type === "steps" ||
		d.type === "checklist" ||
		d.type === "timeline"
	) {
		const items = (d.items || [])
			.map(
				(it, i) =>
					`<li style="animation-delay:${i * 0.35}s"><span class="ctp-mark">${d.type === "checklist" ? "✓" : i + 1}</span>${esc(it)}</li>`,
			)
			.join("");
		inner = `<h3>${title}</h3><ol class="ctp-list ctp-${d.type}">${items}</ol>`;
	} else if (d.type === "mockup") {
		inner = `<div class="ctp-mockup"><div class="ctp-mock-bar"><span></span><span></span><span></span><em>${esc(d.url || "your-product.com")}</em></div><div class="ctp-mock-body">🖥️ ${body}<div class="ctp-cursor">↖</div><div class="ctp-callout">${title}</div></div></div>`;
	} else if (d.type === "progress") {
		const p = Math.max(0, Math.min(100, Number(d.percent) || 0));
		inner = `<h3>${title}</h3><div class="ctp-progress"><div style="width:${p}%"></div></div><p>${body || `${p}%`}</p>`;
	} else if (d.type === "article") {
		let b = body;
		if (d.highlight && b.includes(esc(d.highlight))) {
			b = b.replace(esc(d.highlight), `<mark>${esc(d.highlight)}</mark>`);
		}
		inner = `<div class="ctp-article"><div class="ctp-source">${esc(d.source || "")}</div><h3>${title}</h3><p>${b}</p></div>`;
	} else if (d.type === "bar") {
		const nums = d.numbers || [];
		const labels = d.labels || [];
		const max = Math.max(...nums, 1);
		inner = `<h3>${title}</h3><div class="ctp-bars">${nums.map((n, i) => `<div class="ctp-bar-wrap"><div class="ctp-bar" style="height:${Math.round((n / max) * 160)}px;animation-delay:${i * 0.15}s"><span>${esc(n)}${esc(d.unit || "")}</span></div><label>${esc(labels[i] || "")}</label></div>`).join("")}</div><p>${body}</p>`;
	} else if (d.type === "line") {
		const nums = d.numbers || [];
		const labels = d.labels || [];
		const max = Math.max(...nums, 1);
		const min = Math.min(...nums, 0);
		const pts = nums
			.map(
				(n, i) =>
					`${nums.length < 2 ? 20 : (i / (nums.length - 1)) * 560 + 20},${180 - ((n - min) / (max - min || 1)) * 150}`,
			)
			.join(" ");
		inner = `<h3>${title}</h3><svg class="ctp-line" viewBox="0 0 600 200" preserveAspectRatio="none"><polyline points="${pts}"/></svg><div class="ctp-labels">${labels.map((l) => `<span>${esc(l)}</span>`).join("")}</div><p>${body}</p>`;
	} else if (d.type === "hook") {
		inner = `<div class="ctp-hook"><h2>${title}</h2><p>${body}</p></div>`;
	} else if (d.type === "badge") {
		inner = `<div class="ctp-badge"><strong>${title}</strong><span>${body}</span></div>`;
	} else if (d.type === "transition") {
		inner = `<div class="ctp-transition"><h2>${title}</h2><p>${body}</p></div>`;
	} else {
		inner = `<div class="ctp-kinetic"><h2>${[...(d.title || "")].map((c, i) => `<span style="animation-delay:${i * 0.06}s">${esc(c)}</span>`).join("")}</h2><p>${body}</p><small>🔊 音效預留位 / sound placeholder</small></div>`;
	}
	const anim =
		d._tpl && ANIMATIONS.includes(d._tpl.animation)
			? d._tpl.animation
			: "pop";
	return `<div class="ctp-card ctp-type-${d.type} ctp-anim-${anim}" style="--ctp-accent:${a}">${inner}</div>`;
}

function standaloneHTML(d: CardData, accent: string, css: string): string {
	return `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(d.title || "Creator card")}</title><style>body{margin:0;background:#111;display:grid;place-items:center;min-height:100vh;font-family:system-ui,'Noto Sans TC',sans-serif}${css}</style></head><body>${cardHTML(d, accent)}</body></html>`;
}

const SNIPPET_CSS = `.ctp-card{--ctp-accent:#f59e0b;background:#fff;color:#111;border-radius:20px;padding:28px;max-width:720px;margin:16px auto;box-shadow:0 18px 50px rgba(0,0,0,.25);font-family:system-ui,sans-serif}.ctp-card h2{font-size:44px;margin:.1em 0}.ctp-card mark{background:linear-gradient(transparent 55%,#fde047 55%)}.ctp-compare{display:grid;grid-template-columns:1fr auto 1fr;gap:14px;align-items:stretch}.ctp-side{border-radius:14px;padding:16px;background:#f3f4f6}.ctp-right{background:#fef3c7}.ctp-vs{align-self:center;font-weight:900;color:var(--ctp-accent)}.ctp-list li{margin:10px 0;list-style:none}.ctp-mark{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--ctp-accent);color:#fff;margin-right:8px;font-weight:800}.ctp-progress{height:18px;background:#e5e7eb;border-radius:99px;overflow:hidden}.ctp-progress div{height:100%;background:var(--ctp-accent)}.ctp-bars{display:flex;align-items:end;gap:14px;height:200px}.ctp-bar-wrap{flex:1;text-align:center}.ctp-bar{background:var(--ctp-accent);border-radius:10px 10px 0 0;min-height:8px;position:relative}.ctp-bar span{position:absolute;top:-24px;left:0;right:0;font-weight:800}.ctp-line{width:100%;height:200px}.ctp-line polyline{fill:none;stroke:var(--ctp-accent);stroke-width:5;stroke-linejoin:round}.ctp-labels{display:flex;justify-content:space-between;opacity:.7}.ctp-badge{display:inline-flex;gap:12px;background:#111;color:#fff;padding:16px 20px;border-radius:99px}.ctp-mockup{border-radius:18px;overflow:hidden;border:1px solid #ddd}.ctp-mock-bar{background:#f3f4f6;padding:10px 14px;display:flex;gap:7px;align-items:center}.ctp-mock-bar span{width:12px;height:12px;border-radius:50%;background:#f87171}.ctp-mock-body{padding:48px 20px;text-align:center;background:#fafafa;position:relative}.ctp-callout{display:inline-block;background:var(--ctp-accent);color:#fff;padding:6px 12px;border-radius:99px;font-weight:800}.ctp-hook{text-align:center;background:#111;color:#fff;border-radius:16px;padding:34px 18px}.ctp-hook h2{color:#fde047}.ctp-transition{text-align:center;padding:44px 10px;background:linear-gradient(135deg,#111,#374151);color:#fff;border-radius:16px}@keyframes ctpPop{from{transform:scale(.7);opacity:0}to{transform:scale(1);opacity:1}}.ctp-kinetic h2 span{display:inline-block;animation:ctpPop .5s both}`;

class PickerModal extends Modal {
	plugin: DanielVerseCreatorTemplatePacksPlugin;
	pack: string;
	query: string;

	constructor(app: App, plugin: DanielVerseCreatorTemplatePacksPlugin) {
		super(app);
		this.plugin = plugin;
		this.pack = plugin.settings.defaultPack || "A";
		this.query = "";
	}

	onOpen(): void {
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass("ctp-picker");
		new Setting(contentEl)
			.setName("Choose a template 選擇模板")
			.setHeading();
		contentEl.createEl("p", {
			text: "All 58 templates are free in this plugin. Insert a card into the current note, or copy standalone HTML for a video overlay.",
		});
		const search = contentEl.createEl("input", {
			attr: {
				type: "text",
				placeholder: "搜尋模板：鉤子、圖表、時間軸、hook、chart…",
			},
		});
		search.addClass("ctp-search");
		const tabs = contentEl.createDiv({ cls: "ctp-tabs" });
		const list = contentEl.createDiv({ cls: "ctp-picker-list" });
		const render = (): void => {
			list.empty();
			(TEMPLATES as CreatorTemplate[])
				.filter(
					(t) =>
						(this.pack === "ALL" || t.pack === this.pack) &&
						(!this.query ||
							JSON.stringify(t)
								.toLowerCase()
								.includes(this.query.toLowerCase())),
				)
				.forEach((t) => {
					const row = list.createDiv({ cls: "ctp-row" });
					const info = row.createDiv();
					info.createEl("strong", {
						text: `[${t.pack}] ${t.nameZh}`,
					});
					info.createDiv({
						text: `${t.nameEn} · ${t.category} — ${t.description}`,
						cls: "ctp-row-desc",
					});
					const insert = row.createEl("button", { text: "插入" });
					insert.addEventListener("click", () => {
						this.plugin.insertTemplate(t);
						this.close();
					});
					const copy = row.createEl("button", {
						text: "複製 HTML",
					});
					copy.addEventListener("click", () => {
						void this.plugin.copyHTML(t);
					});
				});
			if (!list.children.length) {
				list.createEl("p", {
					text: "找不到模板，換個關鍵字試試。",
				});
			}
		};
		["ALL", "A", "B", "C"].forEach((p) => {
			const button = tabs.createEl("button", {
				text: p === "ALL" ? "全部" : `Pack ${p}`,
			});
			button.addEventListener("click", () => {
				this.pack = p;
				render();
			});
		});
		search.addEventListener("input", () => {
			this.query = search.value;
			render();
		});
		render();
		search.focus();
	}

	onClose(): void {
		this.contentEl.empty();
	}
}

export default class DanielVerseCreatorTemplatePacksPlugin extends Plugin {
	settings: CreatorTemplateSettings = { ...DEFAULT_SETTINGS };

	async onload(): Promise<void> {
		const saved = (await this.loadData()) as Partial<CreatorTemplateSettings> | null;
		this.settings = {
			accent: safeAccent(saved?.accent),
			speed: ["slow", "normal", "fast"].includes(saved?.speed || "")
				? (saved?.speed)
				: "normal",
			defaultPack: ["A", "B", "C"].includes(saved?.defaultPack || "")
				? (saved?.defaultPack)
				: "A",
		};

		this.registerMarkdownCodeBlockProcessor("creator-card", (source, el) => {
			const data = merged(parseBlock(source));
			el.empty();
			renderCard(el, data, this.settings.accent);
			el.addClass(`ctp-speed-${this.settings.speed}`);
		});

		this.addCommand({
			id: "open-template-picker",
			name: "Open template picker",
			callback: () => new PickerModal(this.app, this).open(),
		});

		const types: Array<[string, string]> = [
			["kinetic", "Insert kinetic typography template"],
			["comparison", "Insert comparison template"],
			["steps", "Insert steps template"],
			["checklist", "Insert checklist template"],
			["mockup", "Insert mockup frame template"],
			["hook", "Insert hook title template"],
			["badge", "Insert pop-up badge template"],
			["progress", "Insert progress bar template"],
			["transition", "Insert transition template"],
			["article", "Insert article highlight template"],
			["bar", "Insert bar chart template"],
			["line", "Insert line chart template"],
			["timeline", "Insert timeline template"],
		];
		types.forEach(([type, name]) => {
			this.addCommand({
				id: `insert-${type}`,
				name,
				editorCallback: (editor: Editor) => {
					const tpl = (TEMPLATES as CreatorTemplate[]).find(
						(t) => t.type === type,
					);
					if (tpl) this.insertTemplate(tpl, editor);
				},
			});
		});

		this.addRibbonIcon(
			"layout-template",
			"DanielVerse Creator Template Packs",
			() => new PickerModal(this.app, this).open(),
		);
		this.addSettingTab(new CreatorSettingTab(this.app, this));
	}

	insertTemplate(tpl: CreatorTemplate, editor?: Editor): void {
		const payload = Object.assign(
			{ template: tpl.id, type: tpl.type },
			JSON.parse(JSON.stringify(tpl.fields)) as TemplateFields,
		);
		const block = "```creator-card\n" + JSON.stringify(payload, null, 2) + "\n```\n";
		const view = this.app.workspace.getActiveViewOfType(MarkdownView);
		const ed = editor || view?.editor;
		if (ed) {
			ed.replaceSelection(block);
			new Notice(`已插入：${tpl.nameZh}`);
		} else if (navigator.clipboard) {
			void navigator.clipboard.writeText(block);
			new Notice("沒有開啟中的筆記，已複製模板 code block");
		}
	}

	async copyHTML(tpl: CreatorTemplate): Promise<void> {
		const data = merged({ template: tpl.id });
		const html = standaloneHTML(data, this.settings.accent, SNIPPET_CSS);
		try {
			await navigator.clipboard.writeText(html);
			new Notice(`已複製 HTML：${tpl.nameZh}`);
		} catch {
			new Notice("複製失敗，請檢查剪貼簿權限");
		}
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}
}

class CreatorSettingTab extends PluginSettingTab {
	plugin: DanielVerseCreatorTemplatePacksPlugin;

	constructor(app: App, plugin: DanielVerseCreatorTemplatePacksPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}


	getSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{
				type: "group",
				heading: "Appearance",
				items: [
					{
						name: "Accent color 主題強調色",
						desc: "Hex color, for example #f59e0b.",
						control: { type: "text", key: "accent", defaultValue: "#f59e0b" },
					},
					{
						name: "Animation speed 動畫速度",
						control: {
							type: "dropdown",
							key: "speed",
							defaultValue: "normal",
							options: { slow: "慢 Slow", normal: "正常 Normal", fast: "快 Fast" },
						},
					},
					{
						name: "Default pack 預設企劃",
						control: {
							type: "dropdown",
							key: "defaultPack",
							defaultValue: "A",
							options: { A: "A 知識圖表", B: "B 短影音", C: "C Faceless 數據" },
						},
					},
				],
			},
			{
				type: "group",
				heading: "About",
				items: [
					{
						name: "Support and other editions",
						desc: "All 58 templates are free in this plugin. Optional commercial editions for other platforms are sold separately and are not required.",
						action: () => {
							window.open(STORE_URL, "_blank");
						},
					},
				],
			},
		];
	}

	getControlValue(key: string): unknown {
		return this.plugin.settings[key as keyof CreatorTemplateSettings];
	}

	async setControlValue(key: string, value: unknown): Promise<void> {
		if (key === "accent") {
			this.plugin.settings.accent = safeAccent(String(value));
		} else if (key === "speed" && (value === "slow" || value === "normal" || value === "fast")) {
			this.plugin.settings.speed = value;
		} else if (key === "defaultPack" && (value === "A" || value === "B" || value === "C")) {
			this.plugin.settings.defaultPack = value;
		} else {
			return;
		}
		await this.plugin.saveSettings();
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl).setName("Appearance").setHeading();
		new Setting(containerEl)
			.setName("Accent color 主題強調色")
			.setDesc("Hex color, for example #f59e0b.")
			.addText((text) =>
				text
					.setValue(this.plugin.settings.accent)
					.onChange(async (value) => {
						this.plugin.settings.accent = safeAccent(value);
						await this.plugin.saveSettings();
					}),
			);
		new Setting(containerEl)
			.setName("Animation speed 動畫速度")
			.addDropdown((dropdown) =>
				dropdown
					.addOptions({
						slow: "慢 Slow",
						normal: "正常 Normal",
						fast: "快 Fast",
					})
					.setValue(this.plugin.settings.speed)
					.onChange(async (value) => {
						this.plugin.settings.speed = value;
						await this.plugin.saveSettings();
					}),
			);
		new Setting(containerEl)
			.setName("Default pack 預設企劃")
			.addDropdown((dropdown) =>
				dropdown
					.addOptions({
						A: "A 知識圖表",
						B: "B 短影音",
						C: "C Faceless 數據",
					})
					.setValue(this.plugin.settings.defaultPack)
					.onChange(async (value) => {
						this.plugin.settings.defaultPack = value;
						await this.plugin.saveSettings();
					}),
			);

		new Setting(containerEl).setName("About").setHeading();
		const counts = ["A", "B", "C"].map(
			(pack) =>
				`${pack} ${(TEMPLATES as CreatorTemplate[]).filter((t) => t.pack === pack).length}`,
		);
		containerEl.createEl("p", {
			text: `All 58 templates are free in this plugin (${counts.join(", ")}). No account, network calls, or telemetry.`,
		});
		new Setting(containerEl)
			.setName("Support and other editions")
			.setDesc(
				"Optional commercial editions for other platforms are sold separately. They are not required to use this plugin.",
			)
			.addButton((button) =>
				button.setButtonText("Open store").onClick(() => {
					window.open(STORE_URL, "_blank");
				}),
			);
	}
}