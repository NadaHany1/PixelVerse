// import {
//   createContext,
//   ReactNode,
//   useState,
//   useEffect,
// } from "react";
// import { login, signup, logout } from "@/services/auth";
// import { supabase } from "@/lib/supabase/client";
// import { User, Session } from "@supabase/supabase-js";

// type AuthResult = {
//   data: {
//     user: User | null;
//     session: Session | null;
//   } | null;
//   error: unknown | null;
// };

// type AuthContextType = {
//   user: User | null;
//   loading: boolean;
//   isLoggedIn: boolean;

//   signupUser: (
//     username: string,
//     email: string,
//     password: string,
//   ) => Promise<AuthResult>;

//   loginUser: (email: string, password: string) => Promise<AuthResult>;

//   logoutUser: () => Promise<void>;
// };

// // const AuthContext = createContext<AuthContextType | null>({null});
// export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const getInitialSession = async () => {
//       setLoading(true);
//       const {
//         data: { session },
//       } = await supabase.auth.getSession();

//       setUser(session?.user ?? null);
//       setLoading(false);
//     };

//     getInitialSession();

//     const {
//       data: { subscription },
//     } = supabase.auth.onAuthStateChange((_event, session) => {
//       setUser(session?.user ?? null);
//       setLoading(false);
//     });

//     return () => {
//       subscription.unsubscribe();
//     };
//   }, []);

//   const signupUser = async (
//     username: string,
//     email: string,
//     password: string,
//   ) => {
//     setLoading(true);
//     try {
//       return await signup(username, email, password);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loginUser = async (email: string, password: string) => {
//     setLoading(true);
//     try {
//       return await login(email, password);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const logoutUser = async () => {
//     setLoading(true);
//     try{
//       await logout();
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         loading,
//         isLoggedIn: !!user,
//         signupUser,
//         loginUser,
//         logoutUser,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };









"use client";

import {
  createContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase/client";

type AuthContextType = {
  user: User | null;
  loading: boolean;
};

export const AuthContext =
  createContext<AuthContextType | null>(null);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}