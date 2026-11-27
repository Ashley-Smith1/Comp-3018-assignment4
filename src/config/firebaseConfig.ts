import { initializeApp, getApps, cert, ServiceAccount } from "firebase-admin/app";
import { getAuth, Auth } from "firebase-admin/auth";
import fs from "fs";
import path from "path";

// Find the Firebase service account file
const serviceAccountPath = path.join(
  process.cwd(),
  "secrets",
  "firebase-service-account.json"
);

// Read the service account credentials
const serviceAccount = JSON.parse(
  fs.readFileSync(serviceAccountPath, "utf8")
) as ServiceAccount;

// Initialize Firebase only if it hasn't been initialized
if (getApps().length === 0) {
  initializeApp({
    credential: cert(serviceAccount)
  });
}

// Export Firebase Authentication
const auth: Auth = getAuth();

export { auth };