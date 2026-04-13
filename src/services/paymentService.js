/**
 * Senior Tip: Decentralizing logic from the UI.
 * This service handles the booking 'Lifecycle'.
 */

export const paymentService = {
  // Logic: Process the booking and set a permanent start time
  processBooking: async (space) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newBooking = {
          id: `PK-${Math.floor(1000 + Math.random() * 9000)}`,
          mall: space.name,
          slot: "A-12 (Premium)",
          // CRITICAL: Set the fixed start time here
          startTime: new Date().getTime(), 
          pricePerHour: parseFloat(space.price.replace('₹', '')),
          status: 'ongoing',
          image: space.image
        };

        // Save to LocalStorage (mimicking a Database POST)
        const current = JSON.parse(localStorage.getItem('user-bookings') || '[]');
        localStorage.setItem('user-bookings', JSON.stringify([newBooking, ...current]));
        
        resolve({ success: true, data: newBooking });
      }, 1500);
    });
  }
};