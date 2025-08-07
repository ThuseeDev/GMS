import { loginRequest, msalInstance } from "../auth/authConfig";

// Function to get the current account
export const getAccount = () => {
    const accounts = msalInstance.getAllAccounts();
    if (accounts.length > 0) {
        return accounts[0]; // Return the first account 
    } else {
        console.error("No accounts found.");
        throw new Error("No accounts found.");
    }
};

// Function to acquire token
export const acquireToken = async () => {
    try {
        const account = getAccount();
        // Acquire token silently
        const tokenResponse = await msalInstance.acquireTokenSilent({
            ...loginRequest,
            account: account,
        })
        return tokenResponse.accessToken;
    } catch (error) {
        console.error("Token acquisition failed: ", error);
        throw new Error("Token acquisition failed");
    }
};


