# Stream Monitor

A Node.js application for monitoring HLS (HTTP Live Streaming) streams. It periodically checks stream availability, validates manifests, and logs the results. Provides a REST API to retrieve monitoring logs.

## Features

- **Automated Monitoring**: Scheduled health checks for HLS streams
- **Manifest Validation**: Verifies that streams contain valid HLS manifests
- **Latency Tracking**: Measures response times for each stream check
- **Comprehensive Logging**: JSON-based logging with timestamps
- **REST API**: Endpoint to retrieve monitoring logs
- **Configurable Streams**: Easy-to-edit JSON configuration for stream URLs

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd stream-monitor
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure streams in `src/config/streams.json`:
   ```json
   [
     {
       "id": "my-stream",
       "url": "https://example.com/stream.m3u8"
     }
   ]
   ```

## Usage

Start the server:

```bash
npm start
```

The application will:

- Start on port 4000
- Run an immediate health check on all configured streams
- Schedule daily health checks at midnight

## API Endpoints

### GET /api/logs

Retrieves all monitoring logs.

**Response**: Array of log entries

```json
[
  {
    "streamId": "mux-test-stream",
    "url": "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
    "status": "SUCCESS",
    "latency": 580,
    "time": "2026-03-08T13:27:01.055Z"
  }
]
```

**Status Codes**:

- `SUCCESS`: Stream is accessible and has valid manifest
- `INVALID_MANIFEST`: Stream accessible but manifest is malformed
- `FAILED`: Stream is not accessible (includes error details)

## Configuration

### Streams Configuration (`src/config/streams.json`)

Add or modify streams to monitor:

```json
[
  {
    "id": "unique-stream-identifier",
    "url": "https://stream-url.com/playlist.m3u8"
  }
]
```

### Scheduling

Health checks run:

- Immediately when the server starts
- Daily at midnight (configurable in `src/jobs/streamScheduler.js`)

## Project Structure

```
src/
├── app.js              # Express application setup
├── server.js           # Server entry point
├── config/
│   └── streams.json    # Stream configuration
├── controllers/
│   └── logs.controller.js  # Logs API controller
├── jobs/
│   └── streamScheduler.js  # Cron job scheduler
├── routes/
│   └── logs.route.js   # API routes
├── services/
│   └── streamChecker.js # Stream health check logic
└── utils/
    └── logger.js       # Logging utility
logs/
└── stream.log          # Monitoring logs
```

## Dependencies

- **express**: Web framework for the API
- **axios**: HTTP client for stream requests
- **node-cron**: Task scheduling for periodic checks

## Development

The application uses a simple architecture with separation of concerns:

- **Services**: Business logic (stream checking)
- **Controllers**: API request handling
- **Jobs**: Background tasks (scheduling)
- **Utils**: Shared utilities (logging)

Logs are stored in JSON Lines format for easy parsing and analysis.
