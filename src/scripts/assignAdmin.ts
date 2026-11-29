import { auth } from "../config/firebaseConfig";

async function assignRoles() {
  try {
    // Assign the admin role
    await auth.setCustomUserClaims("t4GasVvb2QStSoSsLFzh2OhZCXE3", {
      role: "admin",
    });

    console.log("Admin role assigned successfully!");

    // Assign the manager role
    await auth.setCustomUserClaims("adtVK55tidhDfTFxJqy6m9EH0oE2", {
      role: "manager",
    });

    console.log("Manager role assigned successfully!");

    // Assign the officer role
    await auth.setCustomUserClaims("P7YGyGV3oFXpULmP5pwzTTxxqzT2", {
      role: "officer",
    });

    console.log("Officer role assigned successfully!");
  } catch (error) {
    console.error("Failed to assign roles:", error);
    process.exitCode = 1;
  }
}


assignRoles();