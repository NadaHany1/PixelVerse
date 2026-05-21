"use server";

// import { loginSchema } from "@/lib/validation/auth";
// import { login } from "@/services/auth";

// export const loginAction = async (formData: FormData) => {
//   const validatedData = loginSchema.parse({
//     email: formData.get("email"),
//     password: formData.get("password"),
//   });

//   const { error } = await login(validatedData.email, validatedData.password);

//   if (error) {
//     throw new Error(error.message);
//   }
// };

"use server";

import { loginSchema } from "@/lib/validation/auth";
import { login } from "@/services/auth";
import { redirect } from "next/navigation";

export const loginAction = async (formData: FormData) => {
  const rawData = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const validatedFields = loginSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email, password } = validatedFields.data;

  const { error } = await login(email, password);

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }
  redirect("/");
};