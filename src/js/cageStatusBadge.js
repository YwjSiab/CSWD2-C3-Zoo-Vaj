import { Status } from "./statusRules.js";

export function renderBadge(status) {
  const map = {
    [Status.GOOD]: { text: "Good", class: "badge badge-good" },
    [Status.WARN]: { text: "Needs Attention", class: "badge badge-warn" },
    [Status.CRIT]: { text: "Critical", class: "badge badge-crit" }
  };
  const { text, class: cls } = map[status] ?? map[Status.WARN];
  const el = document.createElement("span");
  el.className = cls;
  el.textContent = text;
  return el;
}

export function renderSnapshotTable(dto) {
  const wrap = document.createElement("div");
  wrap.className = "sensor-card";
  wrap.innerHTML = `
    <div class="sensor-row"><strong>Food</strong><span>${dto.foodPct}%</span></div>
    <div class="sensor-row"><strong>Water</strong><span>${dto.waterPct}%</span></div>
    <div class="sensor-row"><strong>Cleanliness</strong><span>${dto.cleanlinessPct}%</span></div>
    <div class="sensor-row"><strong>Temp</strong><span>${dto.tempF}°F</span></div>
    <div class="sensor-row"><strong>Door Locked</strong><span>${dto.doorLocked ? "Yes" : "No"}</span></div>
    <div class="sensor-ts">Updated ${new Date(dto.updatedAt).toLocaleTimeString()}</div>
  `;
  return wrap;
}
