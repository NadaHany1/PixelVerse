// import { supabase } from "@/lib/supabase/client";

// export const signup = async (username: string, email: string, password: string) => {
//   return await supabase.auth.signUp({
//     email,
//     password,
//     options: {
//       data: {
//         username,
//       },
//     },
//   });
// };

// export const login = async (email: string, password: string) => {
//   return await supabase.auth.signInWithPassword({
//     email,
//     password,
//   });
// };

// export const logout = async () => {
//   return await supabase.auth.signOut();
// };

import { createClient } from "@/lib/supabase/server";

export async function login(email: string, password: string) {
  const supabase = await createClient();

  return await supabase.auth.signInWithPassword({
    email,
    password,
  });
}

export async function signup(
  email: string,
  username: string,
  age: number,
  password: string,
) {
  const supabase = await createClient();

  return await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        username,
        age,
      },
    },
  });
}

export async function logout() {
  const supabase = await createClient();

  return await supabase.auth.signOut();
}