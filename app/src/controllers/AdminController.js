export const getStatistics = (queue) => {
    return {
        total: queue.length,
        waiting: queue.filter(
            item => item.status === "Waiting"
        ).length,
        completed: queue.filter(
            item => item.status === "Completed"
        ).length
    };
};

export const callNextCustomer = (queue) => {
    return queue.find(
        item => item.status === "Waiting"
    ) || null;
};