# DoraHacks Submission - HashKey Chain Horizon Hackathon

## Project Name
HashKey AI Sentinel

## Track
AI

## GitHub Link
https://github.com/hamdyx2202/HashKeyAI-Sentinel

## Demo Video
https://www.youtube.com/watch?v=EjBM4iCGoRo

## Short Description (max 256 chars)
AI-powered smart contract security analyzer on HashKey Chain. Scans Solidity code for 10 vulnerability types, scores risk 0-100, and stores audit results on-chain via SecurityRegistry contract.

## Full Description

### HashKey AI Sentinel - AI Security for DeFi

DeFi protocols lose billions to smart contract exploits. Manual audits cost $50K+ and take weeks. HashKey AI Sentinel solves this with automated AI-powered security analysis on HashKey Chain.

### How It Works
1. Submit Solidity source code for analysis
2. Static analyzer scans for 10 known vulnerability patterns
3. AI (Claude) performs deep analysis for logic and business logic issues
4. Risk score calculated (0-100) with severity classification
5. Results stored on-chain via SecurityRegistry contract

### Key Features
- 10 vulnerability pattern detectors (reentrancy, selfdestruct, delegatecall, etc.)
- Security measure recognition (ReentrancyGuard, AccessControl reduce risk score)
- AI-powered deep analysis via Claude for complex vulnerabilities
- On-chain SecurityRegistry contract for permanent audit records
- Side-by-side contract comparison
- Connected to HashKey Chain Testnet (verified Block #25858430)

### Live Demo Results
- Vulnerable contract: Risk 33/100 (MEDIUM) — reentrancy + missing access control
- Safe contract: Risk 3/100 (SAFE) — security measures properly detected
- HashKey Chain Testnet connection verified

### Tech Stack
Claude AI | HashKey Chain (EVM) | Solidity | Node.js | ethers.js

## Tags
AI, DeFi, Security, Smart Contracts, HashKey Chain
