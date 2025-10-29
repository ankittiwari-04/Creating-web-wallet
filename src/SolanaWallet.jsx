import { useState } from "react";
import { mnemonicToSeed } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";
import nacl from "tweetnacl";

export function SolanaWallet({ mnemonic }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [publicKeys, setPublicKeys] = useState([]);

  const handleGenerateWallet = async () => {
    if (!mnemonic) {
      alert("Please generate a mnemonic first!");
      return;
    }

    const seed = await mnemonicToSeed(mnemonic);
    const path = `m/44'/501'/${currentIndex}'/0'`;
    const derivedSeed = derivePath(path, seed.toString("hex")).key;
    const keypair = Keypair.fromSeed(nacl.sign.keyPair.fromSeed(derivedSeed).secretKey.slice(0, 32));

    setPublicKeys([...publicKeys, keypair.publicKey.toBase58()]);
    setCurrentIndex(currentIndex + 1);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Solana Wallets</h2>
      <button onClick={handleGenerateWallet}>Generate Wallet</button>

      <ul style={{ marginTop: "15px" }}>
        {publicKeys.map((pubKey, index) => (
          <li key={index}>{pubKey}</li>
        ))}
      </ul>
    </div>
  );
}
