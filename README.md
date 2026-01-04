# New Relic Learning Project

A simple Node.js/Express API to explore New Relic APM features.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Visit http://localhost:3000 to see available endpoints.

## Available Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | API documentation |
| `/api/todos` | GET | Get all todos |
| `/api/todos/:id` | GET | Get a specific todo |
| `/api/todos` | POST | Create a new todo |
| `/api/todos/:id` | PUT | Update a todo |
| `/api/todos/:id` | DELETE | Delete a todo |
| `/api/slow` | GET | Simulated slow endpoint |
| `/api/error` | GET | Simulated error endpoint |
| `/api/random` | GET | Random response time |

## Testing Endpoints

```bash
# Get all todos
curl http://localhost:3000/api/todos

# Create a todo
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Test New Relic"}'

# Test slow endpoint (2 second delay)
curl http://localhost:3000/api/slow?delay=2000

# Test error endpoint
curl http://localhost:3000/api/error

# Test random response time
curl http://localhost:3000/api/random
```

## Adding New Relic APM

To add New Relic APM monitoring to this project:

1. Sign up at https://newrelic.com
2. Install the New Relic agent:
   ```bash
   npm install newrelic
   ```
3. Download your `newrelic.js` config file from New Relic dashboard
4. Add this as the FIRST line in `server.js`:
   ```javascript
   require('newrelic');
   ```
5. Set your license key as an environment variable or in `newrelic.js`
6. Restart the server

New Relic will automatically instrument Express routes and track:
- Response times
- Throughput
- Error rates
- Transaction traces
- And much more!

