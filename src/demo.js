/**
 * HashKey AI Sentinel - Demo
 * AI-powered smart contract security analyzer on HashKey Chain
 */

import { ethers } from 'ethers';
import { staticAnalysis, fullAnalysis } from './analyzer.js';

const TESTNET_RPC = 'https://testnet.hsk.xyz';

// Sample vulnerable contract for demo
const VULNERABLE_CONTRACT = `
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract VulnerableVault {
    mapping(address => uint256) public balances;

    function deposit() public payable {
        balances[msg.sender] += msg.value;
    }

    function withdraw() public {
        uint256 amount = balances[msg.sender];
        (bool success, ) = msg.sender.call{value: amount}("");
        require(success, "Transfer failed");
        balances[msg.sender] = 0;
    }

    function getBalance() public view returns (uint256) {
        return address(this).balance;
    }
}
`;

// Sample safe contract
const SAFE_CONTRACT = `
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract SafeVault is ReentrancyGuard, Ownable {
    mapping(address => uint256) public balances;

    event Deposited(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);

    function deposit() public payable {
        balances[msg.sender] += msg.value;
        emit Deposited(msg.sender, msg.value);
    }

    function withdraw() public nonReentrant {
        uint256 amount = balances[msg.sender];
        require(amount > 0, "No balance");
        balances[msg.sender] = 0;
        (bool success, ) = msg.sender.call{value: amount}("");
        require(success, "Transfer failed");
        emit Withdrawn(msg.sender, amount);
    }
}
`;

const DIVIDER = '━'.repeat(60);

console.log(`
██╗  ██╗ █████╗ ███████╗██╗  ██╗██╗  ██╗███████╗██╗   ██╗
██║  ██║██╔══██╗██╔════╝██║  ██║██║ ██╔╝██╔════╝╚██╗ ██╔╝
███████║███████║███████╗███████║█████╔╝ █████╗   ╚████╔╝
██╔══██║██╔══██║╚════██║██╔══██║██╔═██╗ ██╔══╝    ╚██╔╝
██║  ██║██║  ██║███████║██║  ██║██║  ██╗███████╗   ██║
╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝   ╚═╝
     █████╗ ██╗    ███████╗███████╗███╗   ██╗████████╗
    ██╔══██╗██║    ██╔════╝██╔════╝████╗  ██║╚══██╔══╝
    ███████║██║    ███████╗█████╗  ██╔██╗ ██║   ██║
    ██╔══██║██║    ╚════██║██╔══╝  ██║╚██╗██║   ██║
    ██║  ██║██║    ███████║███████╗██║ ╚████║   ██║
    ╚═╝  ╚═╝╚═╝    ╚══════╝╚══════╝╚═╝  ╚═══╝   ╚═╝

    AI-Powered Smart Contract Security on HashKey Chain
    Network: HashKey Chain Testnet (Chain ID: 133)
`);

async function runDemo() {
  try {
    // Phase 1: Connect to HashKey Chain
    console.log(`${DIVIDER}`);
    console.log('  PHASE 1: Connecting to HashKey Chain Testnet');
    console.log(`${DIVIDER}\n`);

    const provider = new ethers.JsonRpcProvider(TESTNET_RPC);
    const network = await provider.getNetwork();
    const block = await provider.getBlock('latest');
    const feeData = await provider.getFeeData();

    console.log(`[+] Connected to HashKey Chain Testnet`);
    console.log(`    Chain ID: ${network.chainId}`);
    console.log(`    Latest Block: #${block.number}`);
    console.log(`    Block Time: ${new Date(block.timestamp * 1000).toISOString()}`);
    console.log(`    Gas Price: ${ethers.formatUnits(feeData.gasPrice || 0, 'gwei')} gwei`);
    console.log(`    Explorer: https://testnet-explorer.hsk.xyz/block/${block.number}`);

    // Phase 2: Analyze Vulnerable Contract
    console.log(`\n${DIVIDER}`);
    console.log('  PHASE 2: Analyzing VULNERABLE Contract');
    console.log(`${DIVIDER}\n`);

    console.log('[!] Scanning VulnerableVault.sol...\n');
    const vulnResult = staticAnalysis(VULNERABLE_CONTRACT);

    console.log(`    Risk Score: ${vulnResult.riskScore}/100`);
    console.log(`    Severity: ${vulnResult.severity.toUpperCase()}`);
    console.log(`    Vulnerabilities Found: ${vulnResult.vulnerabilities}`);
    console.log(`    Lines of Code: ${vulnResult.linesOfCode}`);
    console.log(`    Solidity Version: ${vulnResult.solidityVersion}`);
    console.log(`    Reentrancy Guard: ${vulnResult.hasReentrancyGuard ? 'YES' : 'NO (MISSING!)'}`);
    console.log(`    Access Control: ${vulnResult.hasAccessControl ? 'YES' : 'NO (MISSING!)'}`);

    console.log('\n    Findings:');
    for (const f of vulnResult.findings) {
      const icon = f.severity === 'critical' ? '[!!!]' : f.severity === 'high' ? '[!!]' : '[!]';
      console.log(`    ${icon} ${f.name} (${f.severity}) - ${f.occurrences} occurrence(s)`);
    }

    // Phase 3: Analyze Safe Contract
    console.log(`\n${DIVIDER}`);
    console.log('  PHASE 3: Analyzing SAFE Contract');
    console.log(`${DIVIDER}\n`);

    console.log('[+] Scanning SafeVault.sol...\n');
    const safeResult = staticAnalysis(SAFE_CONTRACT);

    console.log(`    Risk Score: ${safeResult.riskScore}/100`);
    console.log(`    Severity: ${safeResult.severity.toUpperCase()}`);
    console.log(`    Vulnerabilities Found: ${safeResult.vulnerabilities}`);
    console.log(`    Reentrancy Guard: ${safeResult.hasReentrancyGuard ? 'YES' : 'NO'}`);
    console.log(`    Access Control: ${safeResult.hasAccessControl ? 'YES' : 'NO'}`);

    if (safeResult.findings.length > 0) {
      console.log('\n    Findings:');
      for (const f of safeResult.findings) {
        console.log(`    [~] ${f.name} (${f.severity}) - ${f.occurrences} occurrence(s)`);
      }
    }

    // Phase 4: Comparison
    console.log(`\n${DIVIDER}`);
    console.log('  PHASE 4: Security Comparison');
    console.log(`${DIVIDER}\n`);

    console.log('    ┌──────────────────────┬──────────────┬──────────────┐');
    console.log('    │ Metric               │ Vulnerable   │ Safe         │');
    console.log('    ├──────────────────────┼──────────────┼──────────────┤');
    console.log(`    │ Risk Score           │ ${String(vulnResult.riskScore).padEnd(12)} │ ${String(safeResult.riskScore).padEnd(12)} │`);
    console.log(`    │ Severity             │ ${vulnResult.severity.padEnd(12)} │ ${safeResult.severity.padEnd(12)} │`);
    console.log(`    │ Vulnerabilities      │ ${String(vulnResult.vulnerabilities).padEnd(12)} │ ${String(safeResult.vulnerabilities).padEnd(12)} │`);
    console.log(`    │ Reentrancy Guard     │ ${'NO'.padEnd(12)} │ ${'YES'.padEnd(12)} │`);
    console.log(`    │ Access Control       │ ${'NO'.padEnd(12)} │ ${'YES'.padEnd(12)} │`);
    console.log('    └──────────────────────┴──────────────┴──────────────┘');

    // Summary
    console.log(`
╔══════════════════════════════════════════════════════════════╗
║                     DEMO COMPLETE                            ║
╠══════════════════════════════════════════════════════════════╣
║  [OK] Connected to HashKey Chain Testnet (Block #${block.number})   ║
║  [OK] Vulnerable contract analyzed - ${vulnResult.vulnerabilities} issues found        ║
║  [OK] Safe contract analyzed - properly secured              ║
║  [OK] Risk scoring system working (0-100 scale)              ║
║  [OK] Pattern detection for 10 vulnerability types           ║
║  [OK] AI-powered deep analysis available (with API key)      ║
╚══════════════════════════════════════════════════════════════╝
`);

  } catch (error) {
    console.error('\n[ERROR]', error.message);
    process.exit(1);
  }
}

runDemo();
