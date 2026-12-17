// Small UI primitives: toasts and modals.

import { escapeHtml } from "./markdown.js";

export function toast(message, kind = "info", timeout = 4200) {
  const root = document.getElementById("toasts");
  if (!root) return;
  const element = document.createElement("div");
  element.className = `toast toast-${kind}`;
  const icon = kind === "success" ? "✦" : kind === "error" ? "⚠" : "›";
  element.innerHTML = `<span class="toast-icon">${icon}</span><span class="toast-text"></span>`;
  element.querySelector(".toast-text").textContent = message;
  root.append(element);
  setTimeout(() => {
    element.classList.add("leaving");
    setTimeout(() => element.remove(), 320);
  }, timeout);
}

export function openModal({ title, body, className = "", onClose = null }) {
  const root = document.getElementById("modal-root");
  const app = document.getElementById("app");
  const previouslyFocused = document.activeElement;
  root.innerHTML = "";
  if (app) app.setAttribute("inert", "");
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML = `
    <div class="modal ${className}" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
      <header class="modal-head">
        <h2>${escapeHtml(title)}</h2>
        <button class="icon-btn modal-close" aria-label="Close">✕</button>
      </header>
      <div class="modal-body"></div>
    </div>`;
  const bodyElement = overlay.querySelector(".modal-body");
  if (typeof body === "string") bodyElement.innerHTML = body;
  else if (body instanceof Node) bodyElement.append(body);

  const onKey = (event) => {
    if (event.key === "Escape") close();
  };
  const close = () => {
    overlay.remove();
    document.removeEventListener("keydown", onKey);
    if (app) app.removeAttribute("inert");
    if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus();
    if (onClose) onClose();
  };
  overlay.querySelector(".modal-close").addEventListener("click", close);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) close();
  });
  document.addEventListener("keydown", onKey);
  root.append(overlay);
  const firstField = overlay.querySelector("input, button, textarea, select, a[href]");
  if (firstField) firstField.focus();
  return { close, body: bodyElement, overlay };
}

export const RARITY_LABEL = {
  common: "Common",
  uncommon: "Uncommon",
  rare: "Rare",
  epic: "Epic",
  legendary: "Legendary",
};

export function itemChip(item, owned = true) {
  if (!item) return "";
  if (!owned) {
    return `<div class="item-chip locked"><span class="item-icon">❔</span><span class="item-name">Undiscovered</span></div>`;
  }
  return `<div class="item-chip rarity-${escapeHtml(item.rarity)}">
      <span class="item-icon">${escapeHtml(item.icon)}</span>
      <span class="item-name">${escapeHtml(item.name)}</span>
      <span class="item-rarity">${RARITY_LABEL[item.rarity] || escapeHtml(item.rarity)}</span>
    </div>`;
}
