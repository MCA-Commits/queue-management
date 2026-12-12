let history = [];

export const addHistory = (customer) => {
    history.push({
        ...customer,
        completedAt: new Date().toLocaleTimeString()
    });

    return history;
};

export const getHistory = () => {
    return history;
};

export const clearHistory = () => {
    history = [];
};

export const getTotalServed = () => {
    return history.length;
};