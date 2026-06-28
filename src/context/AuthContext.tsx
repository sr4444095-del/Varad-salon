/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';

interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone: string;
  createdAt?: any;
  updatedAt?: any;
}

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signUpWithEmail: (email: string, password: string, name: string, phone: string) => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfileDetails: (name: string, phone: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Sync user profile from Firestore
  const syncProfile = async (firebaseUser: User) => {
    const userDocRef = doc(db, 'users', firebaseUser.uid);
    try {
      const userDoc = await getDoc(userDocRef);
      if (userDoc.exists()) {
        const profile = userDoc.data() as UserProfile;
        setUserProfile(profile);
        localStorage.setItem(`user_profile_${firebaseUser.uid}`, JSON.stringify(profile));
      } else {
        // First-time login (e.g. Google auth)
        const newProfile: UserProfile = {
          uid: firebaseUser.uid,
          name: firebaseUser.displayName || 'Valued Client',
          email: firebaseUser.email || '',
          phone: firebaseUser.phoneNumber || '',
          createdAt: new Date(),
          updatedAt: new Date()
        };

        // Write user profile to Firestore
        try {
          await setDoc(userDocRef, {
            ...newProfile,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          });
          setUserProfile(newProfile);
          localStorage.setItem(`user_profile_${firebaseUser.uid}`, JSON.stringify(newProfile));
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${firebaseUser.uid}`);
        }
      }
    } catch (error: any) {
      // Graceful fallback to localStorage on offline / network error
      const isOfflineError = error instanceof Error && 
        (error.message.includes('offline') || error.message.includes('unavailable') || error.message.includes('network'));
      
      if (isOfflineError) {
        console.warn("Firestore is offline, falling back to local storage profile:", error.message);
        const localProfileStr = localStorage.getItem(`user_profile_${firebaseUser.uid}`);
        if (localProfileStr) {
          try {
            setUserProfile(JSON.parse(localProfileStr));
          } catch (e) {
            // ignore JSON parse error
          }
        } else {
          // If no local profile exists, create one in local state
          const fallbackProfile: UserProfile = {
            uid: firebaseUser.uid,
            name: firebaseUser.displayName || 'Valued Client',
            email: firebaseUser.email || '',
            phone: firebaseUser.phoneNumber || '',
            createdAt: new Date(),
            updatedAt: new Date()
          };
          setUserProfile(fallbackProfile);
          localStorage.setItem(`user_profile_${firebaseUser.uid}`, JSON.stringify(fallbackProfile));
        }
      } else {
        console.error("Error syncing profile:", error);
      }
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);
      if (firebaseUser) {
        setUser(firebaseUser);
        await syncProfile(firebaseUser);
      } else {
        setUser(null);
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Google Login (Popup-based for iframe-friendly execution)
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Google login failed:", error);
      throw error;
    }
  };

  // Email Signup
  const signUpWithEmail = async (email: string, password: string, name: string, phone: string) => {
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      // Update standard user display name
      await updateProfile(credential.user, { displayName: name });
      
      const newProfile: UserProfile = {
        uid: credential.user.uid,
        name,
        email,
        phone,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const userDocRef = doc(db, 'users', credential.user.uid);
      try {
        await setDoc(userDocRef, {
          ...newProfile,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
        setUserProfile(newProfile);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${credential.user.uid}`);
      }
    } catch (error) {
      console.error("Signup failed:", error);
      throw error;
    }
  };

  // Email Signin
  const signInWithEmail = async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      console.error("Email login failed:", error);
      throw error;
    }
  };

  // Sign out
  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Update profile attributes
  const updateProfileDetails = async (name: string, phone: string) => {
    if (!user) return;
    const userDocRef = doc(db, 'users', user.uid);
    try {
      await updateDoc(userDocRef, {
        name,
        phone,
        updatedAt: serverTimestamp()
      });
      setUserProfile(prev => prev ? { ...prev, name, phone } : null);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  const isAdmin = user?.email?.toLowerCase() === 'sr4444095@gmail.com';

  return (
    <AuthContext.Provider value={{
      user,
      userProfile,
      loading,
      isAdmin,
      signInWithGoogle,
      signUpWithEmail,
      signInWithEmail,
      logout,
      updateProfileDetails
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
