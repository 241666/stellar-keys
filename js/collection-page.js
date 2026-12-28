
/* =================================
   EDEN-KEYS｜六階段收藏圖鑑系統
================================= */

document.addEventListener("DOMContentLoaded", function () {
  const collectionGrid = document.getElementById("collection-grid");
  const collectionCount = document.getElementById("collection-count");
  const progressFill = document.getElementById("progress-fill");
  const progressMessage = document.getElementById("progress-message");

  // 確認必要的 HTML 元素
  if (
    !collectionGrid ||
    !collectionCount ||
    !progressFill ||
    !progressMessage
  ) {
    console.error("收藏圖鑑頁面缺少必要的 HTML 元素。");
    return;
  }

  // 確認收藏資料系統是否正常載入
  if (!window.EdenCollection) {
    collectionGrid.textContent = "收藏資料載入失敗，請重新整理頁面。";
    return;
  }

  // 讀取六件收藏品資料
  const fragments = window.EdenCollection.getFragments();
  const collected = window.EdenCollection.getCollected();

  const total = fragments.length;

  const collectedCount = fragments.filter(fragment =>
    collected.includes(fragment.id)
  ).length;

  // 更新收藏進度
  collectionCount.textContent = `${collectedCount} / ${total}`;

  const percentage = total === 0
    ? 0
    : (collectedCount / total) * 100;

  progressFill.style.width = `${percentage}%`;

  // 更新進度文字
  if (collectedCount === total && total > 0) {
    progressMessage.textContent =
      "所有遺跡碎片皆已收集，桃源的秘密即將揭曉。";
  } else if (collectedCount === 0) {
    progressMessage.textContent =
      "旅程才剛開始，前往森林探索第一枚碎片吧。";
  } else {
    progressMessage.textContent =
      `已找到 ${collectedCount} 枚碎片，繼續探索剩餘的遺跡吧。`;
  }

  // 清空原有卡片，避免重複產生
  collectionGrid.innerHTML = "";

  // 產生六件收藏品卡片
  fragments.forEach((fragment, index) => {
    const isCollected = collected.includes(fragment.id);

    const card = document.createElement("article");

    card.className = isCollected
      ? "fragment-card collected"
      : "fragment-card locked";

    // 收藏品編號
    const number = document.createElement("span");
    number.className = "fragment-number";
    number.textContent =
      `FRAGMENT ${String(index + 1).padStart(2, "0")}`;

    // 圖片容器
    const imageFrame = document.createElement("div");
    imageFrame.className = "fragment-art-frame";

    // 收藏品圖片
    const image = document.createElement("img");
    image.className = "fragment-art";

    // 直接讀取 collection.js 的圖片路徑
    image.src = fragment.image;

    image.alt = isCollected
      ? fragment.name
      : "尚未解鎖的收藏道具";

    image.loading = "lazy";

    image.onerror = function () {
      image.alt = "圖片載入失敗";
      image.style.display = "none";
    };

    imageFrame.appendChild(image);

    // 收藏品名稱
    const name = document.createElement("h3");

    name.textContent = isCollected
      ? fragment.name
      : "未知的遺跡碎片";

    // 收藏品介紹
    const description = document.createElement("p");
    description.className = "fragment-description";

    description.textContent = isCollected
      ? fragment.description
      : "完成對應的關卡挑戰，揭開這枚碎片的秘密。";

    // 收藏狀態
    const status = document.createElement("span");

    status.className = isCollected
      ? "collected-label"
      : "locked-label";

    status.textContent = isCollected
      ? "✓ 已收入圖鑑"
      : "尚未解鎖";

    // 組合卡片
    card.appendChild(number);
    card.appendChild(imageFrame);
    card.appendChild(name);
    card.appendChild(description);
    card.appendChild(status);

    collectionGrid.appendChild(card);
  });

});
