 # Lumetech Assignment

React Native e-commerce app using the [dummyjson](https://dummyjson.com) API.

## Setup

Node 18+, JDK 17, Android Studio required.

```bash
git clone <repo-url>
cd Lumetech_Assignment
npm install
```

Add your SDK path to `android/local.properties`:
```
sdk.dir=C:\Users\<you>\AppData\Local\Android\Sdk
```

```bash
npm start          # metro bundler
npm run android    # in a second terminal
```

Login with `emilys / emilyspass` or tap **Use demo** on the login screen.

---

## State Management

Used **Redux Toolkit** with two slices — `authSlice` and `cartSlice`.

Auth handles login/logout via `createAsyncThunk` and persists the token to AsyncStorage on success. Cart uses plain synchronous reducers (Immer handles immutability under the hood). A small custom middleware watches for cart actions and writes to AsyncStorage after each one, so persistence stays out of the reducers entirely.

Went with Redux Toolkit over Context because the async thunk pattern is cleaner for API calls, and the middleware approach for persistence scales better than useEffect syncing inside a provider.

---

## Features

- Login with validation and API error handling
- Product grid with live search and pull-to-refresh
- Tap a product image to open a full-screen image carousel with details
- Add to cart, adjust qty, swipe left to delete from cart
- Cart summary with tax estimate and total
- Session and cart both persist across restarts

---

## Notes

- Android only — no `ios/` folder was included in the original project
- Swipe-to-delete built with `Animated` + `PanResponder`, no extra library needed
- Checkout button is UI-only, not wired up
