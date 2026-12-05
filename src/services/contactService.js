import { getFirestoreModule, trackEvent } from "../config/firebase";

/**
 * Save user contact inquiry to Firebase Firestore
 * @param {object} param0 - { name, email, service, message }
 * @returns {Promise<{ success: boolean, id?: string, error?: any }>}
 */
export const saveMessageToFirebase = async ({ name, email, service, message }) => {
  try {
    const { db, collection, addDoc, serverTimestamp } = await getFirestoreModule();
    const docRef = await addDoc(collection(db, "inquiries"), {
      name: name ? name.trim() : "",
      email: email ? email.trim() : "",
      service: service || "Website Development",
      message: message ? message.trim() : "",
      createdAt: serverTimestamp(),
      submittedAt: new Date().toISOString(),
      status: "new",
      platform: typeof navigator !== "undefined" ? navigator.platform : "web",
      url: typeof window !== "undefined" ? window.location.href : "",
    });

    await trackEvent("message_stored_firebase", {
      service: service || "Website Development",
      has_email: Boolean(email),
      inquiry_id: docRef.id,
    });

    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("[Firebase Firestore ERROR]", error.code || error.message);

    trackEvent("message_firebase_error", {
      error_code: error.code || "unknown",
      error_message: error.message || "Failed to write",
    });
    return { success: false, error };
  }
};

/**
 * Submit inquiry to both Firestore and EmailJS
 */
export const submitContactInquiry = async ({ name, email, service, message }) => {
  let firebaseSaved = false;
  let emailSent = false;

  try {
    const fbResult = await saveMessageToFirebase({ name, email, service, message });
    if (fbResult?.success) {
      firebaseSaved = true;
    }
  } catch (fbErr) {
    console.warn("Firebase submission notice:", fbErr);
  }

  try {
    const { default: emailjs } = await import("@emailjs/browser");
    await emailjs.send(
      "service_0kdv6lg",
      "template_sloqnnm",
      {
        from_name: name,
        from_email: email,
        service,
        message,
      },
      "nPrUxNa91OA6Oz5LM"
    );
    emailSent = true;
  } catch (error) {
    console.error("Email sending notice:", error);
  }

  return {
    success: firebaseSaved || emailSent,
    firebaseSaved,
    emailSent,
  };
};
