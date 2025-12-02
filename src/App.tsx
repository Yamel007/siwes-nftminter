// src/App.tsx
import { ConnectButton, useCurrentAccount } from '@mysten/dapp-kit';
import { MintBadge } from './MintBadge';
import './App.css';

function App() {
  const account = useCurrentAccount();

  return (
    <div className="container">
      <header>
        <h1>SIWES PORTAL</h1>
        <div className="wallet-wrapper">
          <ConnectButton />
        </div>
      </header>

      <main>
        {/* Conditional rendering: show the form ONLY if a wallet is connected */}
        {account ? (
          <MintBadge />
        ) : (
          <div className="connect-warning">
            <p>Please connect your wallet to mint your badge.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;