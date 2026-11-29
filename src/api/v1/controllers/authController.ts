import { Request, Response } from "express";

interface FirebaseSignInResponse {
  idToken: string;
  email: string;
  localId: string;
  expiresIn: string;
  refreshToken: string;
}

interface FirebaseErrorResponse {
  error?: {
    message?: string;
  };
}

export const signIn = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { email, password } = req.body ?? {};

  // Check that email and password were provided
  if (
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    !password
  ) {
    res.status(400).json({
      success: false,
      error: {
        message: "Email and password are required",
        code: "INVALID_LOGIN_DATA"
      },
      timestamp: new Date().toISOString()
    });
    return;
  }

  // Read Firebase API key from environment
  const apiKey = process.env.FIREBASE_WEB_API_KEY;

  if (!apiKey) {
    res.status(503).json({
      success: false,
      error: {
        message: "Firebase sign-in is not configured",
        code: "FIREBASE_CONFIG_MISSING"
      },
      timestamp: new Date().toISOString()
    });
    return;
  }

  try {
    const url =
      "https://identitytoolkit.googleapis.com/v1/" +
      "accounts:signInWithPassword?key=" +
      encodeURIComponent(apiKey);

    const firebaseResponse = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password,
        returnSecureToken: true
      })
    });

    if (!firebaseResponse.ok) {
      const result =
        (await firebaseResponse.json()) as FirebaseErrorResponse;

      const firebaseCode = result.error?.message ?? "";

      // Invalid email or password
      if (
        firebaseCode.includes("INVALID_LOGIN_CREDENTIALS") ||
        firebaseCode.includes("INVALID_PASSWORD") ||
        firebaseCode.includes("EMAIL_NOT_FOUND")
      ) {
        res.status(401).json({
          success: false,
          error: {
            message: "Invalid email or password",
            code: "INVALID_CREDENTIALS"
          },
          timestamp: new Date().toISOString()
        });
        return;
      }

      // A missing, rejected or unauthorized API key
      if (
        firebaseCode.includes("API_KEY") ||
        firebaseCode.includes("PROJECT_NOT_FOUND")
      ) {
        res.status(502).json({
          success: false,
          error: {
            message: "Firebase rejected the project API key",
            code: "FIREBASE_API_KEY_ERROR"
          },
          timestamp: new Date().toISOString()
        });
        return;
      }

      res.status(502).json({
        success: false,
        error: {
          message: "Firebase sign-in request failed",
          code: "FIREBASE_SIGNIN_ERROR"
        },
        timestamp: new Date().toISOString()
      });
      return;
    }

    const result =
      (await firebaseResponse.json()) as FirebaseSignInResponse;

    // Match the successful response from the demo
    res.status(200).json({
      idToken: result.idToken,
      email: result.email,
      localId: result.localId,
      expiresIn: result.expiresIn,
      refreshToken: result.refreshToken
    });

  } catch (error) {
    console.error(
      "Firebase sign-in connection error:",
      error instanceof Error ? error.message : "Unknown error"
    );

    res.status(502).json({
      success: false,
      error: {
        message: "Unable to connect to Firebase Authentication",
        code: "FIREBASE_CONNECTION_ERROR"
      },
      timestamp: new Date().toISOString()
    });
  }
};