import { useState } from 'react';
import './App.css';
import { generateMnemonic } from 'bip39';
import { SolanaWallet } from './SolanaWallet';
import { EthereumWallet } from './EthereumWallet';

function App() {
  const [mnemonic, setMnemonic] = useState("");

  const handleGenerateMnemonic = async () => {
    const newMnemonic = await generateMnemonic();
    setMnemonic(newMnemonic);
  };

  return (
    <div className="App">
      <h1>Web Wallet</h1>
      <button onClick={handleGenerateMnemonic} disabled={mnemonic}>
        {mnemonic ? "Mnemonic Generated" : "Generate Mnemonic Phrase"}
      </button>

      {mnemonic && (
        <div>
          <h3>Your Mnemonic Phrase:</h3>
          <p>{mnemonic}</p>
          <SolanaWallet mnemonic={mnemonic} />
          <EthereumWallet mnemonic={mnemonic} />
        </div>
      )}
    </div>
  );
}

export default App;
