# Full-Stack Application with React and Firebase

This is a full-stack application template featuring a React client and a Firebase Cloud Functions server.

## Prerequisites

Before you begin, ensure you have the following installed:

*   [Node.js](https://nodejs.org/) (version 18 or higher)
*   [Firebase CLI](https://firebase.google.com/docs/cli)

## Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd <repository-name>
    ```

2.  **Set up the client:**

    ```bash
    cd client
    npm install
    ```

3.  **Set up the server:**

    ```bash
    cd ../server
    npm install
    ```

## Running the project locally

1.  **Start the client:**

    Navigate to the `client` directory and run the development server:

    ```bash
    cd client
    npm run dev
    ```

    The client will be available at `http://localhost:5173`.

2.  **Start the server:**

    Navigate to the `server` directory and start the Firebase emulators:

    ```bash
    cd server
    npm run serve
    ```

    The functions will be emulated locally.

## Deployment

To deploy the Firebase functions, navigate to the `server` directory and run the following command:

```bash
cd server
npm run deploy
```

This will deploy your functions to Firebase.
