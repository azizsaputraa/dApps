const connectBtn = document.getElementById("connectBtn");
const statusEl = document.getElementById("status");
const addressEl = document.getElementById("address");
const networkEl = document.getElementById("network");
const balanceEl = document.getElementById("balance");

// Avalanche Fuji Testnet chainId (hex)
const AVALANCHE_FUJI_CHAIN_ID = "0xa869";

// State
let isConnected = false;
let currentAddress = null;

// Format AVAX balance
function formatAvaxBalance(balanceWei) {
    const balance = parseInt(balanceWei, 16);
    return (balance / 1e18).toFixed(4);
}

// Disconnect wallet (frontend reset)
function disconnectWallet() {
    isConnected = false;
    currentAddress = null;

    statusEl.textContent = "Not Connected";
    statusEl.style.color = "#ffffff";

    addressEl.textContent = "-";
    networkEl.textContent = "-";
    balanceEl.textContent = "-";

    connectBtn.textContent = "Connect Wallet";
    connectBtn.classList.remove("btn-disconnect");
    connectBtn.classList.add("btn-connect");
}

// Connect wallet
async function connectWallet() {
    // Jika sudah connect → disconnect
    if (isConnected) {
        disconnectWallet();
        return;
    }

    if (typeof window.ethereum === "undefined") {
        alert("Core Wallet tidak terdeteksi. Silakan install Core Wallet.");
        return;
    }

    try {
        statusEl.textContent = "Connecting...";

        const accounts = await window.ethereum.request({
            method: "eth_requestAccounts",
        });

        currentAddress = accounts[0];
        addressEl.textContent = currentAddress;

        const chainId = await window.ethereum.request({
            method: "eth_chainId",
        });

        if (chainId === AVALANCHE_FUJI_CHAIN_ID) {
            networkEl.textContent = "Avalanche Fuji Testnet";
            statusEl.textContent = "Connected ✅";
            statusEl.style.color = "#4cd137";

            const balanceWei = await window.ethereum.request({
                method: "eth_getBalance",
                params: [currentAddress, "latest"],
            });

            balanceEl.textContent = formatAvaxBalance(balanceWei);

            // Update state & tombol → DISCONNECT (MERAH)
            isConnected = true;
            connectBtn.textContent = "Disconnect";
            connectBtn.classList.remove("btn-connect");
            connectBtn.classList.add("btn-disconnect");
        } else {
            networkEl.textContent = "Wrong Network ❌";
            statusEl.textContent = "Please switch to Avalanche Fuji";
            statusEl.style.color = "#fbc531";
            balanceEl.textContent = "-";
        }
    } catch (error) {
        console.error(error);
        statusEl.textContent = "Connection Failed ❌";
    }
}

connectBtn.addEventListener("click", connectWallet);