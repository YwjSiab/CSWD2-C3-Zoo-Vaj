import CageSensor from "./CageSensors.js";
import { renderBadge, renderSnapshotTable } from "./cageStatusBadge.js";

export function initCageSensors() {
  const container = document.getElementById("cageContainer");
  if (!container) {
    console.error("cageContainer not found");
    return;
  }

  const cages = [
    {
      id: "lion-1",
      name: "Lion Enclosure",
      foodPct: 45,
      waterPct: 80,
      cleanlinessPct: 60,
      tempF: 88,
      doorLocked: true
    },
    {
      id: "elephant-1",
      name: "Elephant Habitat",
      foodPct: 90,
      waterPct: 90,
      cleanlinessPct: 95,
      tempF: 80,
      doorLocked: true
    }
  ];

  cages.forEach(cage => {
    const card = document.createElement("div");
    card.className = "cage-card";
    card.dataset.cageId = cage.id;

    Object.entries(cage).forEach(([key, value]) => {
      card.dataset[key] = value;
    });

    const title = document.createElement("h3");
    title.textContent = cage.name;
    card.appendChild(title);

    container.appendChild(card);

    const sensor = new CageSensor(cage.id, () => ({
      foodPct: cage.foodPct,
      waterPct: cage.waterPct,
      cleanlinessPct: cage.cleanlinessPct,
      tempF: cage.tempF,
      doorLocked: cage.doorLocked
    }));

    updateCard(sensor, card);
  });
}


function updateCard(sensor, card) {
  const status = sensor.poll();
  const dto = sensor.toDTO();

  // make sure this card uses the same style as animal cards
  card.classList.add("animal-card", "cage-card");

  // header (title on the left, badge on the right)
  let header = card.querySelector(".cage-header");
  if (!header) {
    header = document.createElement("div");
    header.className = "cage-header";

    // use existing <h3> if present, else create one
    let title = card.querySelector("h3");
    if (!title) {
      title = document.createElement("h3");
      title.textContent = card.dataset.name || dto.cageId;
      card.prepend(title);
    }
    // wrap title so we can flex with the badge
    const titleWrap = document.createElement("div");
    titleWrap.className = "cage-title";
    title.replaceWith(titleWrap);
    titleWrap.appendChild(title);

    // badge host on the right
    const badgeHost = document.createElement("div");
    badgeHost.className = "cage-status";
    header.appendChild(titleWrap);
    header.appendChild(badgeHost);

    card.prepend(header);
  }

  // render badge in header
  const badgeHost = header.querySelector(".cage-status");
  badgeHost.innerHTML = "";
  badgeHost.appendChild(renderBadge(status));

  // snapshot area under header
  let snapHost = card.querySelector(".cage-snapshot");
  if (!snapHost) {
    snapHost = document.createElement("div");
    snapHost.className = "cage-snapshot";
    card.appendChild(snapHost);
  }
  snapHost.innerHTML = "";
  snapHost.appendChild(renderSnapshotTable(dto));
}

