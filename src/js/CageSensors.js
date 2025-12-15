import { evaluateCage, Status } from "./statusRules.js";

export default class CageSensor {
  constructor(cageId, readFn) {
    this.cageId = cageId;
    this.readFn = readFn; // () => { foodPct, waterPct, cleanlinessPct, tempF, doorLocked }
    this.status = Status.GOOD;
    this.lastSnapshot = null;
    this.updatedAt = null;
  }

  poll() {
    const snapshot = this.readFn();
    this.status = evaluateCage(snapshot);
    this.lastSnapshot = snapshot;
    this.updatedAt = new Date().toISOString();
    return this.status;
  }

  toDTO() {
    return {
      cageId: this.cageId,
      status: this.status,
      updatedAt: this.updatedAt,
      ...this.lastSnapshot
    };
  }
}
