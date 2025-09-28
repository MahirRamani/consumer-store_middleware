import { NextResponse } from 'next/server';
import { auth } from './auth'; // Import the auth function from your config file

// The middleware is wrapped with `auth`, which provides the `req.auth` property.
export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;

  console.log("req.auth", req.auth);
  console.log("isLoggedIn", isLoggedIn);
  console.log("nextUrl", nextUrl);
  
  // Define paths that are always public, like the home page and login page
  const isPublicPath = nextUrl.pathname === '/' || nextUrl.pathname === '/login';
  
  // If the user is logged in and trying to access a public path, redirect them to a protected page (e.g., dashboard)
  if (isLoggedIn && isPublicPath) {
    return NextResponse.redirect(new URL('/dashboard', nextUrl));
  }
  
  // If the user is not logged in and tries to access a protected path, redirect them to the login page
  if (!isLoggedIn && !isPublicPath) {
    return NextResponse.redirect(new URL('/login', nextUrl));
  }

  // If none of the above conditions are met, allow the request to proceed
  return NextResponse.next();
});

// Configure a matcher to specify which routes should be processed by the middleware
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};


// // middleware.ts
// import NextAuth from "next-auth";
// import  authConfig  from "./auth.config";
// import type { NextRequest } from "next/server";

// // Get the auth handler from your config
// const { auth } = NextAuth(authConfig);

// // Define your custom middleware function
// export default function middleware(request: NextRequest) {
//   // Log the path for every request that matches the matcher
//   console.log(`Middleware triggered for path: ${request.nextUrl.pathname}`);

//   // Now, call and return the result of the NextAuth middleware
//   return auth(request);
// }

// // Your matcher config remains the same
// export const config = {
//   matcher: ["/admin"],
// };


// // // middleware.ts
// // import NextAuth from "next-auth";
// // import authConfig from "./auth.config"; // See note on auth.config.ts below

// // export const { auth: middleware } = NextAuth(authConfig);

// // console.log("Middleware running");
// // // The matcher config specifies which routes the middleware should run on.
// // export const config = {

  
// //   matcher: [
// //     /*
// //      * Match all request paths except for the ones starting with:
// //      * - api (API routes)
// //      * - _next/static (static files)
// //      * - _next/image (image optimization files)
// //      * - favicon.ico (favicon file)
// //      */
// //     "/((?!api|_next/static|_next/image|favicon.ico).*)",
// //   ],
// // };


// // // import { NextResponse } from "next/server";
// // // import { auth, BASE_PATH } from "./auth.config";

// // // export const config = {
// // //   matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
// // // };

// // // export default auth((req) => {
// // //   const reqUrl = new URL(req.url);
// // //   if (!req.auth && reqUrl?.pathname !== "/") {
// // //     return NextResponse.redirect(
// // //       new URL(
// // //         `${BASE_PATH}/signin?callbackUrl=${encodeURIComponent(
// // //           reqUrl?.pathname
// // //         )}`,
// // //         req.url
// // //       )
// // //     );
// // //   }
// // // });

// // // // import { auth } from "./auth/auth.config";

// // // // export default auth((req) => {
// // // //   const { nextUrl } = req;
// // // //   const isLoggedIn = !!req.auth;

// // // //   console.log("req.auth", req.auth);
// // // //   console.log("isLoggedIn", isLoggedIn);
// // // //   console.log("nextUrl", nextUrl);
  

// // // //   // const isApiAuthRoute = nextUrl.pathname.startsWith("/api/auth");
// // // //   // // 2. Check for your UI login page path, not an API route
// // // //   // const isLoginPage = nextUrl.pathname === "/login";
// // // //   // const isProtectedRoute = nextUrl.pathname.startsWith("/admin");

// // // //   // // This log will prove the middleware is running.
// // // //   // console.log('--- MIDDLEWARE HAS EXECUTED ---');
// // // //   // console.log('Path accessed:', req.nextUrl.pathname);

// // // //   // // Allow all NextAuth API routes to be accessed
// // // //   // if (isApiAuthRoute) {
// // // //   //   return;
// // // //   // }

// // // //   // // 3. If a logged-in user tries to access the login page, redirect them
// // // //   // if (isLoginPage && isLoggedIn) {
// // // //   //   return Response.redirect(new URL("/admin", nextUrl));
// // // //   // }

// // // //   // // If an unauthenticated user tries to access a protected route, redirect them
// // // //   // if (isProtectedRoute && !isLoggedIn) {
// // // //   //   return Response.redirect(new URL("/", nextUrl));
// // // //   // }

// // // //   // Allow the request to proceed if no other conditions are met
// // // //   return;
// // // // });

// // // // export const config = {
// // // //   // Use a regex to match all routes EXCEPT for API routes, Next.js static files, etc.
// // // //   matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
// // // // };






// // // // // // FILE: middleware.ts (Temporary debugging code)

// // // // // import { NextResponse } from 'next/server';
// // // // // import type { NextRequest } from 'next/server';

// // // // // export function middleware(request: NextRequest) {
// // // // //   // This log MUST appear in your terminal if the middleware is running.
// // // // //   console.log('--- MINIMAL MIDDLEWARE IS RUNNING ---');
// // // // //   console.log('Request Path:', request.nextUrl.pathname);
  
// // // // //   // For this test, let's just allow the request to continue.
// // // // //   return NextResponse.next();
// // // // // }

// // // // // // This matcher ensures the middleware runs on all dashboard pages.
// // // // // export const config = {
// // // // //   matcher: '/admin/:path*',
// // // // // };


// // // // // // // FILE: middleware.ts

// // // // // // import NextAuth from "next-auth";
// // // // // // import authConfig from "./src/auth.config";

// // // // // // const { auth } = NextAuth(authConfig);

// // // // // // export default auth((req) => {

// // // // // //   console.log("Middleware running");
  


// // // // // //   const { nextUrl } = req;
// // // // // //   const isLoggedIn = !!req.auth;

// // // // // //   console.log(`isLoggedIn: ${isLoggedIn}`);
  

// // // // // //   const isApiAuthRoute = nextUrl.pathname.startsWith("/api/auth");
// // // // // //   const isPublicRoute = nextUrl.pathname === "/login"; // Add any other public routes here
// // // // // //   const isProtectedRoute = nextUrl.pathname.startsWith("/admin");

// // // // // //   if (isApiAuthRoute) {
// // // // // //     // Allow all API routes for authentication to pass through
// // // // // //     return;
// // // // // //   }

// // // // // //   if (isPublicRoute && isLoggedIn) {
// // // // // //     // If a logged-in user tries to access a public route like /login,
// // // // // //     // redirect them to the dashboard.
// // // // // //     return Response.redirect(new URL("/dashboard", nextUrl));
// // // // // //   }

// // // // // //   if (isProtectedRoute && !isLoggedIn) {
// // // // // //     // If an unauthenticated user tries to access a protected route,
// // // // // //     // redirect them to the login page.
// // // // // //     return Response.redirect(new URL("/", nextUrl));
// // // // // //   }

// // // // // //   // Allow the request to proceed if none of the above conditions are met
// // // // // //   return;
// // // // // // });

// // // // // // // Use a regex to match all routes EXCEPT for API routes, Next.js static files, etc.
// // // // // // export const config = {
// // // // // //   matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
// // // // // // };





// // // // // // // // import { NextResponse, NextRequest } from 'next/server'
 
// // // // // // // // // This function can be marked `async` if using `await` inside
// // // // // // // // export function middleware(request: NextRequest) {
// // // // // // // //   return NextResponse.redirect(new URL('/home', request.url))
// // // // // // // // }
 
// // // // // // // // export const config = {
// // // // // // // //   matcher: '/about/:path*',
// // // // // // // // }

// // // // // // // import NextAuth from "next-auth";
// // // // // // // import NextAuthConfig from "./auth.config";

// // // // // // // const { auth } = NextAuth(NextAuthConfig);

// // // // // // // export default auth((req) => {
// // // // // // //   // The `auth` property is attached to the request
// // // // // // //   // if the user is authenticated.
// // // // // // //   const isLoggedIn = !!req.auth;
// // // // // // //   console.log("ROUTE:", req.nextUrl.pathname);
// // // // // // //   console.log("IS LOGGED IN:", isLoggedIn);
// // // // // // // });

// // // // // // // // Optionally, don't invoke Middleware on some paths
// // // // // // // export const config = {
// // // // // // //   matcher: ["/:path*"],
// // // // // // // };