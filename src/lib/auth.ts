import {
    type User,
    onAuthStateChanged as _onAuthStateChanged,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
  } from "firebase/auth";
  
  import { auth } from "./firebase";
  import { createSession, removeSession } from "@/actions/auth-actions";
  import { redirect } from "next/navigation";
  import { FirebaseError } from "firebase/app";
  
  export function onAuthStateChanged(callback: (authUser: User | null) => void) {
    return _onAuthStateChanged(auth, (authUser) => {
      console.log("Auth state changed:", authUser); // Log current user
      callback(authUser);
    });
  }
  
  export async function signUp({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log("User signed up:", user); // Log user after sign-up
      return user;
    } catch (error) {
      if (error instanceof FirebaseError) {
        console.error("Firebase error on sign-up:", error.code, error.message); // Log Firebase errors
      } else {
        console.error("General error on sign-up:", error); // Log general errors
      }
    }
  }
  
  export async function signIn({
    email,
    password,
  }: {
    email: string;
    password: string;
  }): Promise<string> {
    try {
      console.log("Attempting to sign in with email:", email); // Log email during sign-in
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log("User signed in:", user); // Log user after successful sign-in
  
      const idToken = await user.getIdToken();
      console.log("ID token retrieved:", idToken); // Log token after retrieval
  
      await createSession({ idToken, userId: user.uid });
      console.log("Session created for user:", user.uid); // Log successful session creation
  
      return idToken;
    } catch (error) {
      if (error instanceof FirebaseError) {
        console.error("Firebase error on sign-in:", error.code, error.message); // Log Firebase errors
        switch (error.code) {
          case "auth/invalid-credential":
            throw new Error("Email ou mot de passe incorrect.");
          default:
            throw error;
        }
      } else {
        console.error("General error on sign-in:", error); // Log general errors
        throw new Error("Un problème est survenu lors de la connexion.");
      }
    }
  }
  
  export async function EmailsignOut() {
    try {
      await signOut(auth);
      console.log("User signed out successfully."); // Log sign-out success
      removeSession();
    } catch (error) {
      console.error("Error during sign-out:", error); // Log sign-out error
    }
  }
  