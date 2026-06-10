// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract MantleArkRecorder {
    event DiagnosisRecorded(
        address indexed wallet,
        bytes32 diagnosisHash,
        string archetype,
        uint256 score,
        uint256 timestamp
    );

    function recordDiagnosis(
        address wallet,
        bytes32 diagnosisHash,
        string calldata archetype,
        uint256 score
    ) external {
        require(wallet != address(0), "invalid wallet");
        require(score <= 100, "score too high");

        emit DiagnosisRecorded(
            wallet,
            diagnosisHash,
            archetype,
            score,
            block.timestamp
        );
    }
}
