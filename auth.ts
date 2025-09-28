// FILE: auth.ts

import NextAuth from "next-auth";
import authOptions from "./auth.config"; // Import the config object

// 👇 This line initializes NextAuth and belongs here
export const { 
  handlers, 
  auth, 
  signIn, 
  signOut 
} = NextAuth(authOptions);