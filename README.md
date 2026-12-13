# Delivery Angels – front-end prototype (IIT Patna)

Front-end-only React prototype for Swiggy Food for Thought 2.0. All data is hardcoded in `src/data.js`; cart, orders, bookings and Angel earnings live in the browser's localStorage.

## Run

```
npm install
npm run dev
```

Open http://localhost:5173.

## Demo script

1. **Customer panel**: pick a restaurant → ADD items → Cart → choose a hostel and **Send a Delivery Angel** → Proceed to pay → Pay (simulated) → "Order placed".
2. **Delivery Angel panel** (top switch): a notification pops up → Accept Order → Pickup OTP popup → "I've picked up the bag" → enter the student's Delivery OTP (shown on the customer's Orders page, or tick the demo helper).
3. **University Dineouts** (navbar) → any campus opens the IIT Patna Dineout page (3 nearby restaurants + 2 on-campus canteens) → open one → Book a table → "Table booked".

Tips:
- Open the two panels in two browser windows side by side; they sync live through localStorage.
- "Demo time" in the top bar switches between after-10 PM (Angel flow) and before-10 PM (normal rider).
- "Simulate another order" in the Angel panel shows stacking: 1 order ₹30, 2 orders ₹45, 3 orders ₹55.
- "Reset demo" clears everything.

## Edit

- Restaurants, menus, hostels, the 54 universities, Angel rates and the 5 Dineout options: `src/data.js`
- Images (cropped from the reference screenshots): `public/img/`
