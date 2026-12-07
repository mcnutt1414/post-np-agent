import test from "node:test";
import assert from "node:assert/strict";
import { PersonalSecurityAgent } from "../index.js";

function createStubRegistry({ compromised = false, pending = [], remainingOtps = 95 } = {}) {
  let epoch = 1;
  let otps = remainingOtps;
  return {
    users: new Map([["granny", { id: "granny", name: "Granny Margaret" }]]),
    cluster: { bftQuorum: 4 },
    getRemainingOtps: () => otps,
    refillUserOtpPool: () => { otps = 100; },
    refreshPropertyShares: (propId) => {
      epoch += 1;
      return { propertyId: propId, epoch };
    },
    getSnapshot: () => ({
      users: [{ id: "granny", name: "Granny Margaret", remainingOtps: otps, totalOtps: 100 }],
      properties: [{ id: "PROP-1", title: "123 Maple St", ownerId: "granny", valuationUsd: 850000, shareEpoch: epoch }],
      custodians: [
        { id: "n1", name: "Zurich Vault", compromised },
        { id: "n2", name: "Tokyo Enclave", compromised: false },
        { id: "n3", name: "Toronto Trust", compromised: false },
        { id: "n4", name: "Singapore Hub", compromised: false },
        { id: "n5", name: "Virginia Archive", compromised: false },
      ],
      pendingTransfers: pending,
      ledger: [],
    }),
  };
}

test("Detached Security Agent reports GREEN on healthy baseline and AMBER on compromised node + time-lock", () => {
  const healthyAgent = new PersonalSecurityAgent(createStubRegistry(), { enabled: false, guardedUserId: "granny" });
  assert.equal(healthyAgent.enabled, false);
  assert.equal(healthyAgent.inspect().threatLevel, "GREEN");

  const reg = createStubRegistry({
    compromised: true,
    remainingOtps: 12,
    pending: [{
      transferId: "TX-1",
      propertyTitle: "123 Maple St",
      sellerId: "granny",
      buyerId: "elena",
      buyerName: "Elena Vance",
      salePriceUsd: 850000,
      otpIndexBurned: 0,
      bft: { approvals: 4, totalNodes: 5 },
    }],
  });
  const activeAgent = new PersonalSecurityAgent(reg, { enabled: true, guardedUserId: "granny" });
  const report = activeAgent.inspect();
  assert.equal(report.threatLevel, "AMBER");
  assert.equal(report.recommendations.hasPendingTimeLock, true);
  assert.equal(report.recommendations.shouldRefreshShares, true);
  assert.equal(report.recommendations.shouldRefillOtps, true);

  const defend = activeAgent.autoDefend();
  assert.equal(defend.ok, true);
  assert.equal(reg.getRemainingOtps("granny"), 100);
});
