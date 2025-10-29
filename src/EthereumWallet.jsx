import React, { useState } from 'react';
import { ethers } from 'ethers';

export function EthereumWallet({ mnemonic }) {
  const [wallet, setWallet] = useState(null);

  const generateEthWallet = async () => {
    try {
      const hdNode = ethers.HDNodeWallet.fromPhrase(mnemonic);
      const walletData = {
        address: hdNode.address,
        privateKey: hdNode.privateKey,
      };
      setWallet(walletData);
    } catch (error) {
      console.error('Error generating Ethereum wallet:', error);
    }
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Ethereum Wallet</h2>
      <button onClick={generateEthWallet}>Generate Ethereum Wallet</button>

      {wallet && (
        <div style={{ marginTop: '10px' }}>
          <p><strong>Address:</strong> {wallet.address}</p>
          <p><strong>Private Key:</strong> {wallet.privateKey}</p>
        </div>
      )}
    </div>
  );
}
