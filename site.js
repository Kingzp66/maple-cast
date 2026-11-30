const contactHint = document.querySelector("#contact-hint");
const wechatId = document.querySelector("#wechat-id");
const copyButton = document.querySelector("#copy-wechat");
const copyStatus = document.querySelector("#copy-status");

for (const link of document.querySelectorAll("[data-topic]")) {
  link.addEventListener("click", () => {
    contactHint.textContent = `扫码或复制微信号，添加时备注「${link.dataset.topic}」。`;
  });
}

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(wechatId.textContent.trim());
      copyStatus.textContent = "微信号已复制。";
    } catch {
      copyStatus.textContent = "请长按或选中微信号，手动复制。";
    }
  });
}
