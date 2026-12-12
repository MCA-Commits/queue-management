
// Queue Model

// Add a customer to the queue
export const addToQueue = (queue, customer) => {
    return [...queue, customer];
};

// Get all waiting customers
export const getWaitingCustomers = (queue) => {
    return queue.filter(
        customer => customer.status === "Waiting"
    );
};

// Remove a customer from the queue
export const removeFromQueue = (queue, id) => {
    return queue.filter(
        customer => customer.id !== id
    );
};

// Update customer status
export const updateStatus = (queue, id, status) => {
    return queue.map(customer =>
        customer.id === id
            ? { ...customer, status }
            : customer
    );
};

// Get total customers
export const getTotalCustomers = (queue) => {
    return queue.length;
};
