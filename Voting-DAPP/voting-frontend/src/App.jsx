import { useState, useEffect } from "react";
import { ethers } from "ethers";
import contractData from "./contract/VotingABI.json";
import "./App.css";

function App() {
  const [account, setAccount] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [winner, setWinner] = useState(null);
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(false);
  const [votingEnded, setVotingEnded] = useState(false);

  const contractAddress = import.meta.env.VITE_CONTRACT_ADDRESS;
  const contractABI = contractData.abi;

  
  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask!");
      return;
    }

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setAccount(accounts[0]);

      
      window.ethereum.on("accountsChanged", (accounts) => {
        setAccount(accounts[0]);
        loadContract(accounts[0]);
      });
    } catch (err) {
      console.error(" MetaMask connection failed:", err);
    }
  };


  const loadContract = async (currentAccount = account) => {
    if (!window.ethereum || !currentAccount) return;

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner(currentAccount);
      const votingContract = new ethers.Contract(contractAddress, contractABI, signer);
      setContract(votingContract);

      
      const cands = await votingContract.getCandidates();
      const formatted = cands.map((c) => ({
        name: c.name,
        voteCount: Number(c.voteCount),
      }));
      setCandidates(formatted);

      
      const ended = await votingContract.votingEnded();
      setVotingEnded(ended);
    } catch (err) {
      console.error("Error loading contract:", err);
    }
  };

  
  const vote = async (index) => {
    if (!contract) return;
    setLoading(true);
    try {
      const tx = await contract.vote(index);
      await tx.wait();
      alert("✅ Vote cast successfully!");
      loadContract();
    } catch (err) {
      alert(" " + (err.reason || err.message));
    } finally {
      setLoading(false);
    }
  };

  
  const endVoting = async () => {
    if (!contract) return;
    setLoading(true);
    try {
      const adminAddress = await contract.admin();
      if (account.toLowerCase() !== adminAddress.toLowerCase()) {
        alert(" Only admin can end voting. Switch MetaMask to admin account.");
        setLoading(false);
        return;
      }

      const tx = await contract.endVoting();
      await tx.wait();

      const [name, votes] = await contract.getWinner();
      setWinner({ name, votes: Number(votes) });
      setVotingEnded(true);
    } catch (err) {
      alert(" " + (err.reason || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (account) loadContract();
  }, [account]);

  return (
    <div className="app">
      <h1>🗳️ Decentralized Voting DApp</h1>

      {!account ? (
        <button onClick={connectWallet}>Connect MetaMask</button>
      ) : (
        <p>Connected: {account}</p>
      )}

      {!votingEnded ? (
        <div className="candidate-list">
          {candidates.map((cand, index) => (
            <div key={index} className="candidate-card">
              <h3>{cand.name}</h3>
              <p>Votes: {cand.voteCount}</p>
              <button onClick={() => vote(index)} disabled={loading}>
                Vote
              </button>
            </div>
          ))}
          <button onClick={endVoting} disabled={loading}>
            End Voting
          </button>
        </div>
      ) : (
        winner && (
          <div className="winner">
            <h2>🏆 Winner: {winner.name}</h2>
            <p>Total Votes: {winner.votes}</p>
          </div>
        )
      )}
    </div>
  );
}

export default App;
