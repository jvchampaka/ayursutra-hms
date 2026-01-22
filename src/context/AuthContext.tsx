import { createContext, useContext } from "react";

type UserRole = "ADMIN" | "DOCTOR" | "THERAPIST";

interface AuthContextType {
  role: UserRole;
}

const AuthContext = createContext<AuthContextType>({
  role: "DOCTOR", // default role for now
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const role: UserRole = "DOCTOR"; // change to THERAPIST to test access

  return (
    <AuthContext.Provider value={{ role }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
