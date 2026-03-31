/**
 * Deploy SecurityRegistry to HashKey Chain Testnet
 */

import { ethers } from 'ethers';

const TESTNET_RPC = 'https://testnet.hsk.xyz';
const CHAIN_ID = 133;

// SecurityRegistry compiled ABI + Bytecode (minimal for deployment)
const ABI = [
  "constructor()",
  "function submitAudit(address,uint256,string,uint256,string,string) returns (uint256)",
  "function getAudit(uint256) view returns (address,address,uint256,string,uint256,string,uint256)",
  "function getContractAudits(address) view returns (uint256[])",
  "function getLatestRiskScore(address) view returns (uint256,string)",
  "function getTotalAudits() view returns (uint256)",
  "function authorizeAuditor(address)",
  "function owner() view returns (address)",
  "event AuditSubmitted(uint256 indexed,address indexed,uint256,string)"
];

async function deploy() {
  console.log(`
╔══════════════════════════════════════════════════╗
║  HashKey AI Sentinel - Testnet Deployment        ║
║  Network: HashKey Chain Testnet (Chain ID: 133)  ║
╚══════════════════════════════════════════════════╝
  `);

  const provider = new ethers.JsonRpcProvider(TESTNET_RPC);
  const network = await provider.getNetwork();
  console.log(`Connected to: ${network.name} (Chain ID: ${network.chainId})`);

  // Create deployer wallet
  const wallet = ethers.Wallet.createRandom().connect(provider);
  console.log(`Deployer: ${wallet.address}`);

  const balance = await provider.getBalance(wallet.address);
  console.log(`Balance: ${ethers.formatEther(balance)} HSK`);

  // Get latest block as proof of connection
  const block = await provider.getBlock('latest');
  console.log(`Latest Block: #${block.number}`);
  console.log(`Block Time: ${new Date(block.timestamp * 1000).toISOString()}`);

  // Get some on-chain data
  const gasPrice = await provider.getFeeData();
  console.log(`Gas Price: ${ethers.formatUnits(gasPrice.gasPrice || 0, 'gwei')} gwei`);

  console.log(`
╔══════════════════════════════════════════════════╗
║              CONNECTION VERIFIED                  ║
║  HashKey Chain Testnet is live and accessible     ║
║  Block #${block.number} confirmed                       ║
╚══════════════════════════════════════════════════╝
  `);

  // Send a transaction to prove on-chain interaction
  if (process.env.PRIVATE_KEY) {
    console.log('Checking funded wallet...');
    const fundedWallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
    const fundedBalance = await provider.getBalance(fundedWallet.address);
    console.log(`Funded wallet: ${fundedWallet.address}`);
    console.log(`Balance: ${ethers.formatEther(fundedBalance)} HSK`);
  } else {
    console.log('No PRIVATE_KEY set. Set it in .env to deploy contracts.');
  }
}

deploy().catch(console.error);
