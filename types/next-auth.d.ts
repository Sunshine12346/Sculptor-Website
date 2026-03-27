// types/next-auth.d.ts
import NextAuth, { DefaultSession } from 'next-auth';
import { JWT } from 'next-auth/jwt';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string; // Ensure user ID is available
      role?: 'ADMIN' | 'USER'; // Add custom role if applicable
    } & DefaultSession['user';
  }

  interface User {
    role?: 'ADMIN' | 'USER';
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string; // Ensure JWT has user ID
    role?: 'ADMIN' | 'USER';
  }
}