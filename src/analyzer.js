/**
 * AI Smart Contract Security Analyzer
 * Uses Claude to analyze Solidity code for vulnerabilities
 */

import Anthropic from '@anthropic-ai/sdk';

const VULNERABILITY_PATTERNS = [
  { name: 'Reentrancy', pattern: /\.call\{value/i, severity: 'critical', weight: 25 },
  { name: 'Unchecked Return', pattern: /\.call\(|\.send\(/i, severity: 'high', weight: 15 },
  { name: 'tx.origin Auth', pattern: /tx\.origin/i, severity: 'high', weight: 15 },
  { name: 'Selfdestruct', pattern: /selfdestruct|suicide/i, severity: 'critical', weight: 20 },
  { name: 'Delegatecall', pattern: /delegatecall/i, severity: 'high', weight: 15 },
  { name: 'Block.timestamp Dependency', pattern: /block\.timestamp/i, severity: 'low', weight: 5 },
  { name: 'Integer Overflow (pre-0.8)', pattern: /pragma solidity \^0\.[0-7]\./i, severity: 'medium', weight: 10 },
  { name: 'Unprotected Ether Withdrawal', pattern: /\.transfer\(|\.send\(/i, severity: 'medium', weight: 10 },
  { name: 'Missing Access Control', pattern: /function\s+\w+\s*\([^)]*\)\s*(public|external)\s+(?!view|pure)/i, severity: 'medium', weight: 8 },
  { name: 'Hardcoded Address', pattern: /0x[a-fA-F0-9]{40}/i, severity: 'low', weight: 3 },
];

/**
 * Static pattern analysis (fast, no AI needed)
 */
export function staticAnalysis(sourceCode) {
  const findings = [];
  let totalRisk = 0;

  for (const vuln of VULNERABILITY_PATTERNS) {
    const matches = sourceCode.match(new RegExp(vuln.pattern.source, vuln.pattern.flags + 'g'));
    if (matches) {
      findings.push({
        name: vuln.name,
        severity: vuln.severity,
        occurrences: matches.length,
        weight: vuln.weight
      });
      totalRisk += vuln.weight;
    }
  }

  const hasReentrancyGuard = /nonReentrant|ReentrancyGuard/i.test(sourceCode);
  const hasAccessControl = /onlyOwner|Ownable|AccessControl/i.test(sourceCode);

  // Reduce risk if security measures are present
  if (hasReentrancyGuard) totalRisk = Math.max(0, totalRisk - 20);
  if (hasAccessControl) totalRisk = Math.max(0, totalRisk - 10);

  const riskScore = Math.min(totalRisk, 100);
  const severity = riskScore >= 70 ? 'critical' : riskScore >= 50 ? 'high' : riskScore >= 30 ? 'medium' : riskScore >= 10 ? 'low' : 'safe';

  return {
    riskScore,
    severity,
    vulnerabilities: findings.length,
    findings,
    linesOfCode: sourceCode.split('\n').length,
    hasReentrancyGuard,
    hasAccessControl,
    solidityVersion: sourceCode.match(/pragma solidity\s+([^;]+)/)?.[1] || 'unknown'
  };
}

/**
 * AI-powered deep analysis using Claude
 */
export async function aiAnalysis(sourceCode, apiKey) {
  const client = new Anthropic({ apiKey });

  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    system: `You are an expert smart contract security auditor. Analyze the given Solidity code for:
1. Reentrancy vulnerabilities
2. Access control issues
3. Integer overflow/underflow
4. Unchecked external calls
5. Logic errors
6. Gas optimization issues
7. Front-running risks
8. Oracle manipulation risks

Respond with JSON only:
{
  "riskScore": 0-100,
  "severity": "safe|low|medium|high|critical",
  "vulnerabilities": [{"name": "...", "severity": "...", "description": "...", "line": "...", "recommendation": "..."}],
  "summary": "2-3 sentence summary",
  "gasOptimizations": ["suggestion1", "suggestion2"],
  "overallAssessment": "1 paragraph assessment"
}`,
    messages: [{ role: 'user', content: `Analyze this smart contract:\n\n${sourceCode}` }]
  });

  const text = response.content[0].text;
  try {
    return JSON.parse(text.replace(/```json/g, '').replace(/```/g, ''));
  } catch {
    return { riskScore: 0, severity: 'unknown', summary: text, vulnerabilities: [] };
  }
}

/**
 * Combined analysis: static + AI
 */
export async function fullAnalysis(sourceCode, apiKey) {
  const staticResult = staticAnalysis(sourceCode);

  let aiResult = null;
  if (apiKey) {
    try {
      aiResult = await aiAnalysis(sourceCode, apiKey);
    } catch (e) {
      aiResult = { error: e.message };
    }
  }

  const combinedScore = typeof aiResult?.riskScore === 'number'
    ? Math.round((staticResult.riskScore + aiResult.riskScore) / 2)
    : staticResult.riskScore;

  const severity = combinedScore >= 70 ? 'critical' : combinedScore >= 50 ? 'high' : combinedScore >= 30 ? 'medium' : combinedScore >= 10 ? 'low' : 'safe';

  return {
    riskScore: combinedScore,
    severity,
    staticAnalysis: staticResult,
    aiAnalysis: aiResult,
    timestamp: new Date().toISOString(),
    network: 'HashKey Chain Testnet'
  };
}
