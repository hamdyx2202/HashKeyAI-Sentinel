# HashKey AI Sentinel

**AI-Powered Smart Contract Security Analyzer on HashKey Chain**

> Deploy with confidence. Let AI audit your contracts before attackers find the bugs.

## What It Does

HashKey AI Sentinel scans Solidity smart contracts for security vulnerabilities using a combination of static pattern analysis and AI-powered deep analysis. It connects to HashKey Chain Testnet, analyzes contracts, scores their risk level (0-100), and stores audit results on-chain via the SecurityRegistry contract.

### The Problem
DeFi protocols lose billions to smart contract exploits every year. Manual audits are expensive ($50K-$500K) and slow (weeks). Most developers deploy unaudited code.

### The Solution
An automated AI security analyzer that:
1. **Scans** Solidity code for 10 known vulnerability patterns
2. **Scores** risk on a 0-100 scale with severity classification
3. **Detects** missing security measures (reentrancy guards, access control)
4. **AI Analysis** via Claude for deeper logic and business logic vulnerabilities
5. **Records** audit results on-chain via SecurityRegistry contract
6. **Compares** contracts side-by-side to show security improvements

## Live Demo Results

Successfully tested on HashKey Chain Testnet:

- **Connected**: Block #25858430 on Chain ID 133
- **Vulnerable contract**: Risk Score 33/100 (MEDIUM) — reentrancy + missing access control detected
- **Safe contract**: Risk Score 3/100 (SAFE) — ReentrancyGuard + Ownable detected, risk reduced
- **Gas Price**: 0.001 gwei on HashKey Chain

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  HashKey AI Sentinel                      │
├──────────────┬──────────────────┬────────────────────────┤
│  Static      │   Claude AI      │   HashKey Chain         │
│  Analyzer    │   Deep Analysis  │   (Testnet)             │
│              │                  │                         │
│ 10 vuln      │ Logic errors     │ SecurityRegistry        │
│ patterns     │ Business logic   │ contract stores         │
│ Risk scoring │ Gas optimization │ audit results           │
│ 0-100 scale  │ Recommendations  │ on-chain permanently    │
└──────────────┴──────────────────┴────────────────────────┘
```

## Vulnerability Detection

| # | Vulnerability | Severity | Detection |
|---|--------------|----------|-----------|
| 1 | Reentrancy | Critical | `.call{value}` without guard |
| 2 | Selfdestruct | Critical | `selfdestruct` usage |
| 3 | Unchecked Return | High | `.call()` / `.send()` |
| 4 | tx.origin Auth | High | `tx.origin` for auth |
| 5 | Delegatecall | High | `delegatecall` usage |
| 6 | Integer Overflow | Medium | Pre-0.8 Solidity |
| 7 | Unprotected Withdrawal | Medium | Unguarded transfers |
| 8 | Missing Access Control | Medium | Public/external functions |
| 9 | Timestamp Dependency | Low | `block.timestamp` usage |
| 10 | Hardcoded Address | Low | Embedded addresses |

## Security Measures Detection

The analyzer also checks for **positive** security patterns and reduces risk score accordingly:
- **ReentrancyGuard / nonReentrant**: -20 risk points
- **Ownable / AccessControl / onlyOwner**: -10 risk points

## Quick Start

### Prerequisites
- Node.js 18+
- Anthropic API key (optional, for AI deep analysis)

### Install & Run Demo
```bash
git clone https://github.com/hamdyx2202/HashKeyAI-Sentinel.git
cd HashKeyAI-Sentinel
npm install
node src/demo.js
```

### Run with AI Deep Analysis
```bash
ANTHROPIC_API_KEY=sk-ant-... node src/demo.js
```

## Smart Contract: SecurityRegistry.sol

On-chain registry that permanently stores audit results:

| Method | Description |
|--------|-------------|
| `submitAudit()` | Store audit findings on-chain |
| `getAudit()` | Retrieve audit by ID |
| `getContractAudits()` | Get all audits for a contract |
| `getLatestRiskScore()` | Quick risk check for any address |
| `authorizeAuditor()` | Whitelist trusted AI auditors |

## Project Structure

```
HashKeyAI-Sentinel/
├── contracts/
│   └── SecurityRegistry.sol    # On-chain audit registry
├── src/
│   ├── analyzer.js             # Static + AI security analyzer
│   ├── connect.js              # HashKey Chain testnet connection
│   └── demo.js                 # Full demo with live testnet data
├── package.json
├── README.md
└── LICENSE
```

## Tech Stack

| Component | Technology |
|-----------|-----------|
| AI Engine | Claude (Anthropic) |
| Blockchain | HashKey Chain Testnet (EVM, Chain ID 133) |
| Smart Contract | Solidity (SecurityRegistry) |
| Analysis | Static pattern matching + AI deep analysis |
| Backend | Node.js + ethers.js |

## Why HashKey Chain?

- **EVM Compatible**: Standard Solidity tools work out of the box
- **Low Gas Fees**: ~0.001 gwei makes on-chain audit storage affordable
- **Institutional Grade**: Regulatory-compliant infrastructure ideal for security tools
- **Fast Blocks**: Quick transaction confirmation for real-time auditing

## Use Cases

- **Before Deployment**: Scan contracts before mainnet deployment
- **Continuous Monitoring**: Re-audit after upgrades or patches
- **Due Diligence**: Investors check protocol security before committing funds
- **Compliance**: Maintain on-chain audit trail for regulatory requirements

## License

MIT

---

**Built for [HashKey Chain Horizon Hackathon](https://dorahacks.io/hackathon/2045) — AI Track**
