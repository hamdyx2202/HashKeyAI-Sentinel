// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title SecurityRegistry
 * @notice On-chain registry for AI-powered smart contract security audits on HashKey Chain
 * @dev Stores audit results, risk scores, and vulnerability reports permanently on-chain
 */
contract SecurityRegistry {

    struct AuditReport {
        address contractAddress;
        address auditor;
        uint256 riskScore;        // 0-100 (0=safe, 100=critical)
        string severity;          // "safe", "low", "medium", "high", "critical"
        uint256 vulnerabilities;  // number of issues found
        string summary;           // AI-generated summary
        string detailedReport;    // full audit findings
        uint256 timestamp;
        bool verified;
    }

    address public owner;
    uint256 public totalAudits;
    mapping(uint256 => AuditReport) public audits;
    mapping(address => uint256[]) public contractAudits;
    mapping(address => bool) public authorizedAuditors;

    event AuditSubmitted(uint256 indexed auditId, address indexed contractAddress, uint256 riskScore, string severity);
    event AuditorAuthorized(address indexed auditor);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    modifier onlyAuditor() {
        require(authorizedAuditors[msg.sender] || msg.sender == owner, "Not authorized auditor");
        _;
    }

    constructor() {
        owner = msg.sender;
        authorizedAuditors[msg.sender] = true;
    }

    function authorizeAuditor(address auditor) external onlyOwner {
        require(auditor != address(0), "Invalid address");
        authorizedAuditors[auditor] = true;
        emit AuditorAuthorized(auditor);
    }

    function revokeAuditor(address auditor) external onlyOwner {
        require(auditor != address(0), "Invalid address");
        authorizedAuditors[auditor] = false;
    }

    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "Invalid address");
        owner = newOwner;
    }

    function submitAudit(
        address _contractAddress,
        uint256 _riskScore,
        string calldata _severity,
        uint256 _vulnerabilities,
        string calldata _summary,
        string calldata _detailedReport
    ) external onlyAuditor returns (uint256) {
        require(_riskScore <= 100, "Risk score must be 0-100");

        uint256 auditId = totalAudits;
        audits[auditId] = AuditReport({
            contractAddress: _contractAddress,
            auditor: msg.sender,
            riskScore: _riskScore,
            severity: _severity,
            vulnerabilities: _vulnerabilities,
            summary: _summary,
            detailedReport: _detailedReport,
            timestamp: block.timestamp,
            verified: true
        });

        contractAudits[_contractAddress].push(auditId);
        totalAudits++;

        emit AuditSubmitted(auditId, _contractAddress, _riskScore, _severity);
        return auditId;
    }

    function getAudit(uint256 auditId) external view returns (
        address contractAddress,
        address auditor,
        uint256 riskScore,
        string memory severity,
        uint256 vulnerabilities,
        string memory summary,
        uint256 timestamp
    ) {
        AuditReport memory r = audits[auditId];
        return (r.contractAddress, r.auditor, r.riskScore, r.severity, r.vulnerabilities, r.summary, r.timestamp);
    }

    function getDetailedReport(uint256 auditId) external view returns (string memory) {
        return audits[auditId].detailedReport;
    }

    function getContractAudits(address _contract) external view returns (uint256[] memory) {
        return contractAudits[_contract];
    }

    function getLatestRiskScore(address _contract) external view returns (uint256 riskScore, string memory severity) {
        uint256[] memory ids = contractAudits[_contract];
        require(ids.length > 0, "No audits found");
        AuditReport memory latest = audits[ids[ids.length - 1]];
        return (latest.riskScore, latest.severity);
    }

    function getTotalAudits() external view returns (uint256) {
        return totalAudits;
    }
}
