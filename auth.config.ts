// FILE: auth.config.ts

import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import dbConnect from "@/lib/config/db";
import { User as UserModel } from "@/models/User";
import NextAuth, { User as AuthUser } from "next-auth"; // Import the base User type
import { User } from "@/types";
import { AppRole } from "@/lib/config/rolesConfig";

// Zod schema for input validation
const credentialsSchema = z.object({
    username: z.string().trim().min(1, "Username is required"),
    password: z.string().min(1, "Password is required"),
});

export const BASE_PATH = "/api/auth";

const authOptions: NextAuthConfig = {
    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                username: { label: "Username", type: "text", placeholder: "jsmith" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials): Promise<AuthUser | null> {
                console.log("🔍 Starting authentication...");
                console.log("📝 Credentials received:", {
                    username: credentials?.username,
                    hasPassword: !!credentials?.password
                });
                try {
                    const validated = credentialsSchema.safeParse(credentials);
                    if (!validated.success) return null;

                    const { username, password } = validated.data;
                    console.log("✅ Input validation passed");

                    // Connect to database
                    await dbConnect();
                    console.log("✅ Database connected");

                    // Find user
                    const user = await UserModel.findOne({
                        username: username
                    }).lean<User & { _id: string, password: string }>();

                    console.log("👤 User found:", user ? "Yes" : "No");
                    console.log("👤 User found is :", user);
                    if (!user) {
                        console.error(`❌ User not found: ${username}`);
                        return null;
                    }

                    // // --- THIS IS THE MISSING STEP ---
                    // console.log("🔑 Verifying password...");
                    // const isPasswordValid = await bcrypt.compare(password, user.password);

                    // if (!isPasswordValid) {
                    //     console.error(`❌ Invalid password for user: ${username}`);
                    //     return null;
                    // }
                    // console.log("✅ Password is valid!");
                    // // --------------------------------


                    // CRITICAL: Return an object with 'id' and other properties
                    // that will be passed to the jwt callback.
                    return {
                        id: user._id.toString() as string,
                        name: user.username,
                        role: user.role,
                        allowedTabs: user.allowedTabs,
                    };
                } catch (error) {
                    console.error("Authorize Error:", error);
                    return null;
                }
            },
        }),
    ],
    callbacks: {
        jwt({ token, user }) {
            // On sign-in, the 'user' object is available.
            // We add its properties to the token.
            if (user) {
                token.id = user.id;
                token.username = user.username;
                token.role = user.role;
                token.allowedTabs = user.allowedTabs;
            }
            return token;
        },
        session({ session, token }) {
            // The session object gets its properties from the token.
            if (token && session.user) {
                session.user.id = token.id as string;
                session.user.username = token.username;
                session.user.role = token.role as AppRole; // Cast to your AppRole type
                session.user.allowedTabs = token.allowedTabs as string[];
            }
            return session;
        },
    },
    // pages: {
    //     signIn: "/login",
    // },
    session: {
        strategy: "jwt",
    },
    basePath: BASE_PATH,
    secret: process.env.NEXTAUTH_SECRET,
};

export default authOptions;
// export default authOptions;
export const { handlers, auth, signIn, signOut } = NextAuth(authOptions);

// // FILE: auth.config.ts

// import type { NextAuthConfig } from "next-auth";
// import Credentials from "next-auth/providers/credentials";
// import bcrypt from "bcryptjs";
// import { z } from "zod"; // Add zod for validation
// import dbConnect from "@/lib/config/db";
// import { User } from "@/models/User";
// import { AppRole, User_ } from "./types";

// // Validation schema for credentials
// const credentialsSchema = z.object({
//     username: z.string().min(2, "Username is required").trim(),
//     password: z.string().min(8, "Password is required"),
// });

// export default {
//     providers: [
//         Credentials({
//             name: "credentials",
//             credentials: {
//                 username: {
//                     label: "Username",
//                     type: "text",
//                     placeholder: "Enter your username"
//                 },
//                 password: {
//                     label: "Password",
//                     type: "password"
//                 }
//             },
//             async authorize(credentials): Promise<User_ | null> {
//                 try {
//                     // Validate input using zod schema
//                     const validatedCredentials = credentialsSchema.safeParse(credentials);

//                     if (!validatedCredentials.success) {
//                         console.warn("Invalid credentials format:", validatedCredentials.error);
//                         return null;
//                     }

//                     const { username, password } = validatedCredentials.data;

//                     // Connect to database
//                     await dbConnect();

//                     // Find user with explicit typing
//                     const user = await User.findOne({
//                         username: username.toLowerCase() // Case-insensitive lookup
//                     }).lean<User_ & {_id: string, password: string }>(); // Use lean() for better performance

//                     if (!user) {
//                         console.warn(`Authentication failed: User not found for username: ${username}`);
//                         return null;
//                     }

//                     // Verify password
//                     const isPasswordValid = await bcrypt.compare(password, user.password);

//                     if (!isPasswordValid) {
//                         console.warn(`Authentication failed: Invalid password for username: ${username}`);
//                         return null;
//                     }

//                     // Log successful authentication (without sensitive data)
//                     console.info(`User authenticated successfully: ${user.username}`);

//                     // Return sanitized user object
//                     return {
//                         _id: user._id.toString(),
//                         username: user.username,
//                         role: user.role,
//                         allowedTabs: user.allowedTabs || [],
//                     };
//                 } catch (error) {
//                     console.error("Authentication error:", error);
//                     return null;
//                 }
//             },
//         }),
//     ],
//     callbacks: {
//         // JWT callback - runs whenever JWT is created/updated
//         async jwt({ token, user, trigger }) {
//             try {
//                 // On sign in, add user data to token
//                 if (user) {
//                     token.id = user.id;
//                     token.username = user.username;
//                     token.role = user.role;
//                     token.allowedTabs = user.allowedTabs;
//                 }

//                 // // Handle token updates/refresh
//                 // if (trigger === "update" && token.id) {
//                 //     // Optionally refresh user data from database
//                 //     await dbConnect();
//                 //     const refreshedUser = await User.findById(token.id).lean<User_>();

//                 //     if (refreshedUser) {
//                 //         token.role = refreshedUser.role;
//                 //         token.allowedTabs = refreshedUser.allowedTabs || [];
//                 //     }
//                 // }

//                 return token;
//             } catch (error) {
//                 console.error("JWT callback error:", error);
//                 return token;
//             }
//         },

//         // Session callback - runs whenever session is checked
//         async session({ session, token }) {
//             try {
//                 if (token && session.user) {
//                     session.user._id = token._id;
//                     session.user.username = token.username;
//                     session.user.role = token.role;
//                     session.user.allowedTabs = token.allowedTabs;
//                 }
//                 return session;
//             } catch (error) {
//                 console.error("Session callback error:", error);
//                 return session;
//             }
//         },
//     },
//     pages: {
//         signIn: "/login",
//         error: "/auth/error", // Custom error page
//     },
//     session: {
//         strategy: "jwt" as const,
//         maxAge: 24 * 60 * 60, // 30 days
//     },
//     // Security configurations
//     useSecureCookies: process.env.NODE_ENV === "production",
//     debug: process.env.NODE_ENV === "development",
// } satisfies NextAuthConfig;
