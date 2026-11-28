export const env = {
    port: Number(process.env.PORT || 3002),
    firebaseApiKey: process.env.FIREBASE_API_KEY || "AIzaSyDsBfPcqdIA2j6NMlI0KWQvbE9ZnPcU2fs",
    firebaseAuthDomain: process.env.FIREBASE_AUTH_DOMAIN || "apirestgym.firebaseapp.com",
    firebaseProjectId: process.env.FIREBASE_PROJECT_ID || "apirestgym"
}
