import morgan from "morgan";
import fs from "fs";
import path from "path";

// Create the logs folder if it doesn't exist
const logDirectory = path.join(process.cwd(), "src", "logs");

fs.mkdirSync(logDirectory, { recursive: true });

// Create a file to store HTTP request logs
const accessLogStream = fs.createWriteStream(
  path.join(logDirectory, "access.log"),
  { flags: "a" }
);

// Log HTTP requests in the terminal
export const consoleLogger = morgan("dev");

// Log HTTP requests in a file
export const fileLogger = morgan("combined", {
  stream: accessLogStream
});