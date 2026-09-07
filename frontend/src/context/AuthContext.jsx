import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const STORAGE_KEY = "guideme_auth";

const defaultUser = {
  name: "Sathvika Reddy",
  email: "sathvika@example.com",
  onboardingComplete: false,
};

function getStoredAuth() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return null;
    }

    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getStoredAuth);

  useEffect(() => {
    if (auth) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [auth]);

  const login = (email, password) => {
    if (!email || !password) {
      return {
        success: false,
        message: "Please enter your email and password.",
      };
    }

    const existing = getStoredAuth();

    const user = existing?.user || {
      ...defaultUser,
      email,
    };

    setAuth({
      user: {
        ...user,
        email,
      },
      isAuthenticated: true,
    });

    return {
      success: true,
    };
  };

  const signup = ({ name, email }) => {
    if (!name || !email) {
      return {
        success: false,
        message: "Please complete the required fields.",
      };
    }

    setAuth({
      user: {
        name,
        email,
        onboardingComplete: false,
      },
      isAuthenticated: true,
    });

    return {
      success: true,
    };
  };

  const completeOnboarding = (answers = {}) => {
    setAuth((current) => ({
      ...current,
      user: {
        ...current.user,
        onboardingComplete: true,
        onboardingAnswers: answers,
      },
      isAuthenticated: true,
    }));
  };

  const logout = () => {
    setAuth(null);
  };

  const value = {
    auth,
    user: auth?.user || null,
    isAuthenticated: Boolean(auth?.isAuthenticated),
    login,
    signup,
    completeOnboarding,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}