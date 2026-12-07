# sovereign-deed-agent

**Optional, Detached, Zero-Custody Personal Security Agent ("Granny Guardian")** for the Sovereign Deed protocol.

## Architectural Boundary
* **Not integrated out of the box:** The core protocol (`sovereign-deed-core`) runs 100% standalone without any AI agent.
* **Zero Key Custody:** This watchtower only reads public ledger events, pending time-locks, vault health, and OTP ticket balances. Even if compromised, it holds **zero OTP keys** and cannot forge a transfer.
* **Human Safety Layer:** Translates cryptographic telemetry into plain English, surveils 24/7 for hacked vaults or suspicious opt-in time-locks, and triggers one-click **Emergency Freeze** and **Proactive Share Refresh**.

## Ecosystem Repos
* **Core Protocol:** [sovereign-deed-core](https://github.com/mcnutt1414/sovereign-deed-core)
* **Detached Watchtower Agent (this repo):** `sovereign-deed-agent`
* **Interactive Multi-Page Demo:** [sovereign-deed-demo](https://github.com/mcnutt1414/sovereign-deed-demo)
* **Composed Umbrella Repo:** [security-agent](https://github.com/mcnutt1414/security-agent)

## Run Standalone Tests
```bash
npm test
```
