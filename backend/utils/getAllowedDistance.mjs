const getAllowedDistance = (expiryTime) => {
    const now = new Date();

    const hoursLeft =
        (new Date(expiryTime) - now) /
        (1000 * 60 * 60);

    if (hoursLeft > 8) {
        return 20000; // 20 km
    }

    if (hoursLeft > 4) {
        return 10000; // 10 km
    }

    if (hoursLeft > 2) {
        return 5000; // 5 km
    }

    return 2000; // 2 km
};

export default getAllowedDistance;