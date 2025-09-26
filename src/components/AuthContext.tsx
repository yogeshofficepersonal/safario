import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  id: string;
  email?: string;
  phone?: string;
  fullName: string;
  language: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  loginWithPhone: (phone: string, otp: string) => Promise<boolean>;
  socialLogin: (provider: 'google' | 'facebook' | 'apple') => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
  sendOTP: (phone: string) => Promise<boolean>;
  verifyOTP: (phone: string, otp: string) => Promise<boolean>;
  sendEmailVerification: (email: string) => Promise<boolean>;
  resetPassword: (email: string) => Promise<boolean>;
  loginAttempts: number;
  isBlocked: boolean;
}

interface SignupData {
  fullName: string;
  email?: string;
  phone?: string;
  password: string;
  language: string;
  acceptedTerms: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isBlocked, setIsBlocked] = useState(false);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock login logic
    if (loginAttempts >= 5) {
      setIsBlocked(true);
      return false;
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock successful login (in real app, validate against backend)
    if (email === "user@example.com" && password === "Password123!") {
      setUser({
        id: "1",
        email,
        fullName: "Test User",
        language: "en",
        isEmailVerified: true,
        isPhoneVerified: false
      });
      setLoginAttempts(0);
      setIsBlocked(false);
      return true;
    } else {
      setLoginAttempts(prev => prev + 1);
      return false;
    }
  };

  const loginWithPhone = async (phone: string, otp: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock OTP validation
    if (otp === "123456") {
      setUser({
        id: "2",
        phone,
        fullName: "Phone User",
        language: "en",
        isEmailVerified: false,
        isPhoneVerified: true
      });
      setLoginAttempts(0);
      setIsBlocked(false);
      return true;
    }
    return false;
  };

  const socialLogin = async (provider: 'google' | 'facebook' | 'apple'): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock social login
    setUser({
      id: "3",
      email: `user@${provider}.com`,
      fullName: `${provider} User`,
      language: "en",
      isEmailVerified: true,
      isPhoneVerified: false
    });
    return true;
  };

  const signup = async (data: SignupData): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock successful signup
    setUser({
      id: Date.now().toString(),
      email: data.email,
      phone: data.phone,
      fullName: data.fullName,
      language: data.language,
      isEmailVerified: false,
      isPhoneVerified: false
    });
    return true;
  };

  const logout = () => {
    setUser(null);
    setLoginAttempts(0);
    setIsBlocked(false);
  };

  const sendOTP = async (phone: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`OTP sent to ${phone}: 123456`); // In real app, this would be sent via SMS
    return true;
  };

  const verifyOTP = async (phone: string, otp: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return otp === "123456";
  };

  const sendEmailVerification = async (email: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`Verification email sent to ${email}`);
    return true;
  };

  const resetPassword = async (email: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`Password reset email sent to ${email}`);
    return true;
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      loginWithPhone,
      socialLogin,
      signup,
      logout,
      sendOTP,
      verifyOTP,
      sendEmailVerification,
      resetPassword,
      loginAttempts,
      isBlocked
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