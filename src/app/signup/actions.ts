"use server";

import { signupSchema } from "@/lib/validation/auth";
import { signup } from "@/services/auth";
import { redirect } from "next/navigation";

export const signupAction = async (formData: FormData) => {
  const rawData = {
    email: formData.get("email"),
    username: formData.get("username"),
    age: Number(formData.get("age")),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  };

  const validatedFields = signupSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email, username, age, password } = validatedFields.data;

  const { error } = await signup(email, username, age, password);

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  redirect("/");
};