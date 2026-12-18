# Weather & Study Planner Pro (Week 2 Deliverable)

> **Disclaimer:** Weather readings are loaded from local static JSON fixtures (`weather-guntur.json`, `weather-hyderabad.json`). They are simulated test data, not a live weather forecast.

## Enhancements Included
- **Weather Dashboard:** Temperature hero display, dynamic weather icon, humidity/wind badges, loading & error states, and `AbortController` race-condition protection.
- **Task Manager:** Priorities (`High`, `Medium`, `Low`), keyword search, completion progress bar, **Clear Completed**, **Undo Delete** toast notifications, and **Dark/Light Mode** persistence.
- **Unit Tests (`test.html`):** Covers empty arrays, filtering by status and search query, immutability, and `localStorage` schema validation.

## How to Run
1. Extract this folder and open a terminal inside `week-2-pro-v2/`.
2. Start a local server:
   ```bash
   npx --yes http-server . -p 8080 -c-1
   ```
3. Visit `http://127.0.0.1:8080` for the app and `http://127.0.0.1:8080/test.html` for the automated unit tests.
