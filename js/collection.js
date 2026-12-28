
/* =========================================
   EDEN-KEYS｜六階段收藏系統
   保留原有三件收藏品與 localStorage 紀錄
========================================= */

(function () {
  "use strict";

  /* 收藏紀錄的儲存名稱：沿用舊版，不清除既有資料 */
  const STORAGE_KEY = "edenKeysCollectedFragments";

  /* 六件收藏品資料 */
  const FRAGMENTS = [
    {
      id: "forest-jade",
      level: 1,
      name: "森林翡翠",
      image: "images/forest-jade.png",
      description: "蘊含森林能量的古老翡翠，據說是森林守護者的祝福。"
    },
    {
      id: "ancient-mark",
      level: 2,
      name: "古木印記",
      image: "images/ancient-mark.png",
      description: "刻有古老符文的木質印記，封存著森林深處流傳的記憶。"
    },
    {
      id: "eden-core",
      level: 3,
      name: "桃源核心",
      image: "images/eden-core.png",
      description: "蘊含桃源之力的古代核心，是通往桃源祕境的重要收藏。"
    },
    {
      id: "ancient-compass",
      level: 4,
      name: "古語羅盤",
      image: "images/ancient-compass.png",
      description: "指向森林深處的古老羅盤，能引領旅人尋找失落的道路。"
    },
    {
      id: "moonlight-feather",
      level: 5,
      name: "月光羽章",
      image: "images/moonlight-feather.png",
      description: "承載月光與古老故事的羽章，記錄著秘境中的每一段旅程。"
    },
    {
      id: "eden-chronicle",
      level: 6,
      name: "桃源秘典",
      image: "images/eden-chronicle.png",
      description: "記載桃源祕境歷史的古老典籍，是完成全部試煉後的重要紀念。"
    }
  ];

  /* 讀取已收藏的道具 ID */
  function getCollected() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) return [];

      const parsed = JSON.parse(saved);

      if (!Array.isArray(parsed)) return [];

      /* 只保留目前存在的收藏 ID，並排除重複項目 */
      const validIds = new Set(FRAGMENTS.map((item) => item.id));

      return [...new Set(
        parsed.filter((id) => validIds.has(id))
      )];

    } catch (error) {
      console.warn("無法讀取收藏紀錄。", error);
      return [];
    }
  }

  /* 取得全部收藏品資料 */
  function getFragments() {
    return FRAGMENTS.map((fragment) => ({ ...fragment }));
  }

  /* 檢查指定收藏品是否已取得 */
  function hasFragment(id) {
    return getCollected().includes(id);
  }

  /* 依照關卡取得收藏品 */
  function collectForLevel(level) {
    const fragment = FRAGMENTS.find(
      (item) => item.level === Number(level)
    );

    if (!fragment) {
      return {
        success: false,
        alreadyCollected: false,
        fragment: null
      };
    }

    const collected = getCollected();

    /* 已經取得過，不重複新增 */
    if (collected.includes(fragment.id)) {
      return {
        success: true,
        alreadyCollected: true,
        fragment: { ...fragment }
      };
    }

    collected.push(fragment.id);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(collected)
      );

      return {
        success: true,
        alreadyCollected: false,
        fragment: { ...fragment }
      };

    } catch (error) {
      console.warn("無法儲存收藏紀錄。", error);

      return {
        success: false,
        alreadyCollected: false,
        fragment: { ...fragment }
      };
    }
  }

  /* 提供給其他 JavaScript 檔案使用 */
  window.EdenCollection = {
    getFragments,
    getCollected,
    hasFragment,
    collectForLevel
  };

})();
