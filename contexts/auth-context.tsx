"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { User } from "@/lib/types";
import { mockUsers } from "@/lib/mock-data";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (
    username: string,
    email: string,
    password: string
  ) => Promise<boolean>;
  logout: () => void;
  showLoginModal: boolean;
  showSignupModal: boolean;
  openLoginModal: () => void;
  openSignupModal: () => void;
  closeModals: () => void;
  // Favorites functionality
  favorites: string[];
  addFavorite: (logoId: string) => void;
  removeFavorite: (logoId: string) => void;
  isFavorite: (logoId: string) => boolean;
  toggleFavorite: (logoId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  const isAuthenticated = user !== null;
  const isAdmin = user?.role === "admin";

  const login = useCallback(
    async (email: string, _password: string): Promise<boolean> => {
      const foundUser = mockUsers.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );
      if (foundUser) {
        setUser(foundUser);
        setShowLoginModal(false);
        return true;
      }
      return false;
    },
    []
  );

  const signup = useCallback(
    async (
      username: string,
      email: string,
      _password: string
    ): Promise<boolean> => {
      const newUser: User = {
        id: String(Date.now()),
        username,
        email,
        role: "user",
        createdAt: new Date().toISOString().split("T")[0],
        uploadsCount: 0,
      };
      setUser(newUser);
      setShowSignupModal(false);
      return true;
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    setFavorites([]);
  }, []);

  const openLoginModal = useCallback(() => {
    setShowSignupModal(false);
    setShowLoginModal(true);
  }, []);

  const openSignupModal = useCallback(() => {
    setShowLoginModal(false);
    setShowSignupModal(true);
  }, []);

  const closeModals = useCallback(() => {
    setShowLoginModal(false);
    setShowSignupModal(false);
  }, []);

  // Favorites functions
  const addFavorite = useCallback((logoId: string) => {
    setFavorites((prev) => {
      if (prev.includes(logoId)) return prev;
      return [...prev, logoId];
    });
  }, []);

  const removeFavorite = useCallback((logoId: string) => {
    setFavorites((prev) => prev.filter((id) => id !== logoId));
  }, []);

  const isFavorite = useCallback(
    (logoId: string) => {
      return favorites.includes(logoId);
    },
    [favorites]
  );

  const toggleFavorite = useCallback((logoId: string) => {
    setFavorites((prev) => {
      if (prev.includes(logoId)) {
        return prev.filter((id) => id !== logoId);
      }
      return [...prev, logoId];
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isAdmin,
        login,
        signup,
        logout,
        showLoginModal,
        showSignupModal,
        openLoginModal,
        openSignupModal,
        closeModals,
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
