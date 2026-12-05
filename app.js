// app.js - أنيميشن وتفاعلات بصرية خفيفة
document.addEventListener("DOMContentLoaded", () => {
  injectAnimationStyles();
  initToastSystem();
  animateMenuCards();
  observeDynamicChanges();
});

// 1. حقن كلاسات الأنيميشن الأساسية
function injectAnimationStyles() {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(14px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes cartBounce {
      0%, 100% { transform: scale(1); }
      40% { transform: scale(1.04); }
      70% { transform: scale(0.98); }
    }
    .anim-card {
      opacity: 0;
      animation: fadeSlideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .anim-cart-pop {
      animation: cartBounce 0.35s ease;
    }
    button:active {
      transform: scale(0.97);
    }
    #cafeToast {
      position: fixed;
      top: 18px;
      left: 50%;
      transform: translateX(-50%) translateY(-120%);
      background-color: var(--bg-hero, #2C1E16);
      color: var(--text-hero, #F9F6F0);
      border: 1px solid var(--accent-caramel, #C88A4B);
      padding: 10px 20px;
      border-radius: 14px;
      font-size: 13px;
      font-weight: 700;
      z-index: 9999;
      box-shadow: 0 12px 30px rgba(0,0,0,0.25);
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
      opacity: 0;
      pointer-events: none;
      white-space: nowrap;
    }
    #cafeToast.show {
      transform: translateX(-50%) translateY(0);
      opacity: 1;
    }
  `;
  document.head.appendChild(style);
}

// 2. استبدال alert() بإشعار عائم أنيق (Toast)
function initToastSystem() {
  const toast = document.createElement("div");
  toast.id = "cafeToast";
  document.body.appendChild(toast);

  let toastTimer;
  window.showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  };

  // تحويل أي alert عادي لإشعار شيك أوتوماتيك
  window.alert = (msg) => window.showToast(msg);
}

// 3. تتابع ظهور كروت المينيو والطلبات بنعومة
function animateMenuCards(containerSelector = "#menuGrid") {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  const cards = container.children;
  Array.from(cards).forEach((card, index) => {
    card.classList.remove("anim-card");
    void card.offsetWidth; // إعادة تشغيل الأنيميشن
    card.style.animationDelay = `${index * 0.055}s`;
    card.classList.add("anim-card");
  });
}

// 4. مراقبة التغييرات الحية (تغيير القسم، إضافة للسلة، وصول أوردر جديد)
function observeDynamicChanges() {
  const targets = ["#menuGrid", "#ordersList", "#topItemsList"];
  targets.forEach((selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    const observer = new MutationObserver(() => {
      animateMenuCards(selector);
    });
    observer.observe(el, { childList: true });
  });

  // نبضة شريط السلة لما العدد يزيد
  const cartCount = document.getElementById("cartCount");
  const cartBar = document.getElementById("cartBar");
  if (cartCount && cartBar) {
    const cartObserver = new MutationObserver(() => {
      cartBar.classList.remove("anim-cart-pop");
      void cartBar.offsetWidth;
      cartBar.classList.add("anim-cart-pop");
    });
    cartObserver.observe(cartCount, { childList: true, characterData: true, subtree: true });
  }
}
