
export const generateToken = (name, tokenNumber) => {
    if (!name || !name.trim()) {
        return null;
    }

    return {
        id: Date.now(),
        name: name.trim(),
        token: `A${tokenNumber}`,
        status: "Waiting",
        time: new Date().toLocaleTimeString()
    };
};
