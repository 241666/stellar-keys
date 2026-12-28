
/* =================================
   EDEN-KEYS｜收藏圖鑑頁面系統
================================= */

document.addEventListener("DOMContentLoaded", function () {
  const collectionGrid = document.getElementById("collection-grid");
  const collectionCount = document.getElementById("collection-count");
  const progressFill = document.getElementById("progress-fill");
  const progressMessage = document.getElementById("progress-message");

  // 確認收藏資料系統是否正常載入
  if (!window.EdenCollection) {
    collectionGrid.textContent = "收藏資料載入失敗，請重新整理頁面。";
    return;
  }

  // 讀取收藏資料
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
    progressMessage.textContent = "所有遺跡碎片皆已收集，桃源的秘密即將揭曉。";
  } else if (collectedCount === 0) {
    progressMessage.textContent = "旅程才剛開始，前往森林探索第一枚碎片吧。";
  } else {
    progressMessage.textContent = `已找到 ${collectedCount} 枚碎片，繼續探索剩餘的遺跡吧。`;
  }

  // 每一枚碎片對應的圖片
  const fragmentImages = {
    "forest-jade": "images/forest-jade.png",
    "ancient-mark": "images/ancient-mark.png",
    "eden-core": "images/eden-core.png"
  };

  // 產生收藏卡片
  fragments.forEach((fragment, index) => {
    const isCollected = collected.includes(fragment.id);

    const card = document.createElement("article");
    card.className = isCollected
      ? "fragment-card collected"
      : "fragment-card locked";

    const number = document.createElement("span");
    number.className = "fragment-number";
    number.textContent = `FRAGMENT 0${index + 1}`;

    const imageFrame = document.createElement("div");
    imageFrame.className = "fragment-art-frame";

    const image = document.createElement("img");
    image.className = "fragment-art";
    image.src = fragmentImages[fragment.id] || "";
    image.alt = isCollected
      ? fragment.name
      : "尚未解鎖的收藏道具";
    image.loading = "lazy";

    imageFrame.appendChild(image);

    const name = document.createElement("h3");
    name.textContent = isCollected
      ? fragment.name
      : "未知的遺跡碎片";

    const description = document.createElement("p");
    description.className = "fragment-description";
    description.textContent = isCollected
      ? fragment.description
      : "完成對應的關卡挑戰，揭開這枚碎片的秘密。";

    const status = document.createElement("span");
    status.className = isCollected
      ? "collected-label"
      : "locked-label";
    status.textContent = isCollected
      ? "✓ 已收入圖鑑"
      : "尚未解鎖";

    card.appendChild(number);
    card.appendChild(imageFrame);
    card.appendChild(name);
    card.appendChild(description);
    card.appendChild(status);

    collectionGrid.appendChild(card);
  });
});
