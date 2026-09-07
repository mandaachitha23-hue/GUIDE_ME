
import { createContext, useContext, useMemo, useState } from "react";

const AppStateContext = createContext(null);

const DEFAULT_STATE = {
  mood: {
    current: null,
    note: "",
    saved: false,
  },

  goals: [],

  preferences: {
    notifications: true,
    dailyReminder: true,
    weeklySummary: true,
    privateMode: false,
    theme: "light",
  },

  wellness: {
    score: 82,
  },
};

function loadInitialState() {
  try {
    const savedState = localStorage.getItem("guideme_app_state");

    if (!savedState) {
      return DEFAULT_STATE;
    }

    return {
      ...DEFAULT_STATE,
      ...JSON.parse(savedState),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function AppStateProvider({ children }) {
  const [state, setState] = useState(loadInitialState);

  const updateState = (updates) => {
    setState((previous) => {
      const nextState = {
        ...previous,
        ...updates,
      };

      try {
        localStorage.setItem(
          "guideme_app_state",
          JSON.stringify(nextState)
        );
      } catch {
        // Ignore localStorage errors.
      }

      return nextState;
    });
  };

  const updateMood = (mood, note = "") => {
    updateState({
      mood: {
        current: mood,
        note,
        saved: true,
      },
    });
  };

  const clearMood = () => {
    updateState({
      mood: {
        current: null,
        note: "",
        saved: false,
      },
    });
  };

  const updatePreferences = (preferences) => {
    updateState({
      preferences: {
        ...state.preferences,
        ...preferences,
      },
    });
  };

  const addGoal = (goal) => {
    const newGoal = {
      id: Date.now(),
      ...goal,
      createdAt: new Date().toISOString(),
    };

    updateState({
      goals: [...state.goals, newGoal],
    });

    return newGoal;
  };

  const removeGoal = (goalId) => {
    updateState({
      goals: state.goals.filter((goal) => goal.id !== goalId),
    });
  };

  const updateGoal = (goalId, updates) => {
    updateState({
      goals: state.goals.map((goal) =>
        goal.id === goalId
          ? {
              ...goal,
              ...updates,
            }
          : goal
      ),
    });
  };

  const resetAppState = () => {
    setState(DEFAULT_STATE);

    try {
      localStorage.removeItem("guideme_app_state");
    } catch {
      // Ignore localStorage errors.
    }
  };

  const value = useMemo(
    () => ({
      state,

      mood: state.mood,
      goals: state.goals,
      preferences: state.preferences,
      wellness: state.wellness,

      updateState,
      updateMood,
      clearMood,
      updatePreferences,

      addGoal,
      removeGoal,
      updateGoal,

      resetAppState,
    }),
    [state]
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error(
      "useAppState must be used inside AppStateProvider"
    );
  }

  return context;
}

