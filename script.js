(function () {
  function initSafeLogSystem() {
    const tabButtons = Array.from(document.querySelectorAll("#logTabs .log-tab-btn"));
    const panels = {
      life: document.getElementById("logPanel-life"),
      contacts: document.getElementById("logPanel-contacts"),
      quests: document.getElementById("logPanel-quests"),
    };

    function activateTab(tabName) {
      tabButtons.forEach((btn) => {
        const isCurrent = btn.getAttribute("data-log-tab") === tabName;
        btn.classList.toggle("active", isCurrent);
      });

      Object.keys(panels).forEach((key) => {
        const panel = panels[key];
        if (!panel) return;
        const match = key === tabName;
        panel.classList.toggle("active", match);
        panel.style.display = match ? "block" : "none";
      });
    }

    // 綁定三個分頁按鈕
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        const target = btn.getAttribute("data-log-tab");
        if (target) activateTab(target);
      });
    });

    // 填充「家人朋友訊息」（純 createElement，不碰 innerHTML）
    const contactList = document.getElementById("contactMsgList");
    const refreshMsgBtn = document.getElementById("refreshMsgBtn");
    const messagesData = [
      { sender: "爸爸", time: "10 分鐘前", text: "傳了他家貓咪窩在電熱毯上翻肚的照片，說他們安全屋暖氣很穩，叫妳別擔心。" },
      { sender: "朋友 A", time: "32 分鐘前", text: "剛經過城東淹水的量販店，水面下居然還整齊排著一堆全新腳踏車，用磁力鉤就能撈上來！" },
      { sender: "媽媽", time: "1 小時前", text: "說剛用安全屋小烤箱烤了地瓜，配熱茶超舒服，提醒妳冷氣別開太強（17°C 剛剛好）。" },
      { sender: "朋友 C", time: "剛剛", text: "安全屋的水耕箱長出第一批小番茄了，紅通通的看起來很療癒。" }
    ];

    function renderMessagesSafe() {
      if (!contactList) return;
      while (contactList.firstChild) {
        contactList.removeChild(contactList.firstChild);
      }
      messagesData.forEach((item) => {
        const card = document.createElement("div");
        card.className = "msg-item";

        const head = document.createElement("div");
        const senderSpan = document.createElement("span");
        senderSpan.className = "msg-sender";
        senderSpan.textContent = item.sender;

        const timeSpan = document.createElement("span");
        timeSpan.className = "msg-time";
        timeSpan.textContent = item.time;

        head.appendChild(senderSpan);
        head.appendChild(timeSpan);

        const body = document.createElement("div");
        body.style.marginTop = "3px";
        body.textContent = item.text;

        card.appendChild(head);
        card.appendChild(body);
        contactList.appendChild(card);
      });
    }

    // 填充「每日任務」（每天三選：助人 / 物資 / 懲罰）
    const questList = document.getElementById("dailyQuestList");
    const refreshQuestBtn = document.getElementById("refreshQuestBtn");
    const questsData = [
      {
        type: "help",
        badge: "🤝 助人",
        title: "投放暖冬物資包",
        desc: "附近一戶帶著小嬰兒的普通人家缺奶粉與毛毯，可駕安全屋低空經過投放。",
        logText: "駕著安全屋悄悄經過城南公寓，精準投放了奶粉、毛毯與熱湯包給受困家庭。"
      },
      {
        type: "loot",
        badge: "📦 物資",
        title: "量販店倉庫撈泡麵",
        desc: "城西量販店二樓倉庫被幾隻遊蕩喪屍佔據，裡面有整排完整泡麵與罐頭（可留著送人）。",
        logText: "啟動安全屋防禦與機械臂，清開量販店二樓遊蕩喪屍，順利撈回三大箱泡麵與午餐肉罐頭！"
      },
      {
        type: "punish",
        badge: "⚡ 懲罰",
        title: "解救被掠奪者挾持的孩子",
        desc: "系統偵測到廢棄交流道有一夥壞人抓了幾個小孩當糧食並搶劫路人，可啟動安全屋反彈護盾與震盪脈衝過去教訓他們。",
        logText: "駕駛安全屋突襲廢棄交流道，開啟反彈護盾震飛掠奪者武器、教訓了壞人一頓，並把孩子安全送到良善庇護所！"
      }
    ];

    function appendLifeLogSafe(text) {
      const lifeList = document.getElementById("logList");
      if (!lifeList) return;
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      const row = document.createElement("div");
      row.className = "log-entry";
      row.style.cssText = "padding:6px 8px;border-bottom:1px solid rgba(148,163,184,0.2);font-size:12px;line-height:1.4;";
      row.textContent = `[${timeStr}] ${text}`;
      lifeList.insertBefore(row, lifeList.firstChild);
    }

    function renderQuestsSafe() {
      if (!questList) return;
      while (questList.firstChild) {
        questList.removeChild(questList.firstChild);
      }
      questsData.forEach((q) => {
        const card = document.createElement("div");
        card.className = "quest-item";

        const header = document.createElement("div");
        header.className = "quest-header";

        const titleEl = document.createElement("strong");
        titleEl.style.color = "#f8fafc";
        titleEl.textContent = q.title;

        const badgeEl = document.createElement("span");
        badgeEl.className = `quest-badge ${q.type}`;
        badgeEl.textContent = q.badge;

        header.appendChild(titleEl);
        header.appendChild(badgeEl);

        const descEl = document.createElement("div");
        descEl.textContent = q.desc;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quest-action-btn";
        btn.textContent = "🚀 駕安全屋出動";
        btn.addEventListener("click", function () {
          btn.disabled = true;
          btn.textContent = "✅ 已完成並寫入生活紀錄";
          appendLifeLogSafe(q.logText);
        });

        card.appendChild(header);
        card.appendChild(descEl);
        card.appendChild(btn);
        questList.appendChild(card);
      });
    }

    if (refreshMsgBtn) refreshMsgBtn.addEventListener("click", renderMessagesSafe);
    if (refreshQuestBtn) refreshQuestBtn.addEventListener("click", renderQuestsSafe);

    renderMessagesSafe();
    renderQuestsSafe();
    activateTab("life");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSafeLogSystem);
  } else {
    initSafeLogSystem();
  }
})();