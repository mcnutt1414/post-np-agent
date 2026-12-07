# post-np-agent — Post-NP Informatic Security (Detached Watchtower Agent)

**Optional, Detached, Zero-Custody Personal Security Agent ("Granny Guardian")** for **Post-NP Informatic Security**.

## Architectural Boundary
* **Not integrated out of the box:** The core protocol ([post-np-core](https://github.com/mcnutt1414/post-np-core)) runs 100% standalone without any AI agent.
* **Zero Key Custody:** This watchtower only reads public ledger events, pending time-locks, vault health, and OTP ticket balances. Even if compromised, it holds **zero OTP keys** and cannot forge a transfer.
* **Human Safety Layer:** Translates cryptographic telemetry into plain English, surveils 24/7 for hacked vaults or suspicious opt-in time-locks, and triggers one-click **Emergency Freeze** and **Proactive Share Refresh**.

## Ecosystem Repos
* **Core Protocol:** [post-np-core](https://github.com/mcnutt1414/post-np-core)
* **Detached Watchtower Agent (this repo):** [post-np-agent](https://github.com/mcnutt1414/post-np-agent)
* **Interactive Multi-Page Demo:** [post-np-demo](https://github.com/mcnutt1414/post-np-demo)
* **Composed Umbrella Repo:** [post-np-informatic-security](https://github.com/mcnutt1414/post-np-informatic-security)

## Run Standalone Tests
```bash
npm test
```
