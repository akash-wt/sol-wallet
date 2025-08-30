"use client";

import { useEffect, useState, useMemo } from "react";
import {
  ConnectionProvider,
  WalletProvider,
  useWallet,
} from "@solana/wallet-adapter-react";
import {
  WalletModalProvider,
  WalletDisconnectButton,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import { PhantomWalletAdapter } from "@solana/wallet-adapter-wallets";
import "@solana/wallet-adapter-react-ui/styles.css";
import axios from "axios";

function Dashboard() {
  const { publicKey, connected } = useWallet();
  const [price, setPrice] = useState<number | null>(null);
  const [token, setToken] = useState<"BONK" | "SOL">("BONK");

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const id = token === "BONK" ? "bonk" : "solana";
        const res = await axios.get(
          `https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd`
        );
        setPrice(res.data[id]?.usd || null);
      } catch (err) {
        console.error("Error fetching price:", err);
        setPrice(null);
      }
    };

    fetchPrice();
    const interval = setInterval(fetchPrice, 10000);
    return () => clearInterval(interval);
  }, [token]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h1 className="text-3xl font-bold mb-6">Solana Wallet Connection</h1>
      <div className="flex gap-4 mb-4">
        <WalletMultiButton className="bg-indigo-700 text-white rounded-lg px-6 py-3 hover:bg-indigo-800 transition" />
        <WalletDisconnectButton className="bg-red-700 text-white rounded-lg px-6 py-3 hover:bg-red-800 transition" />
      </div>

      {connected && publicKey && (
        <p className="mt-2 font-mono">Wallet: {publicKey.toBase58()}</p>
      )}

      <div className="flex gap-4 mt-4">
        <button
          className={`px-4 py-2 rounded-lg ${
            token === "BONK" ? "bg-green-600" : "bg-gray-700"
          } hover:bg-green-700`}
          onClick={() => setToken("BONK")}
        >
          BONK
        </button>
        <button
          className={`px-4 py-2 rounded-lg ${
            token === "SOL" ? "bg-blue-600" : "bg-gray-700"
          } hover:bg-blue-700`}
          onClick={() => setToken("SOL")}
        >
          SOL
        </button>
      </div>

      <p className="mt-4 text-lg">
        Current {token} Price:{" "}
        {price !== null ? `$${price.toFixed(6)}` : "Loading..."}
      </p>
    </div>
  );
}

export default function App() {
  const wallets = useMemo(() => [new PhantomWalletAdapter()], []);

  return (
    <ConnectionProvider endpoint="https://solana-devnet.g.alchemy.com/v2/6AmDWOqyYR46J3sGghnHIkg_04v5YzZb">
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <Dashboard />
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}
