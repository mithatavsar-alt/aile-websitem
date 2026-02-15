import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Kimlik",
      credentials: {
        email: { label: "E-posta", type: "text" },
        sifre: { label: "Şifre", type: "password" }
      },
      async authorize(credentials) {
        if (credentials?.email && credentials.sifre) {
          return { id: "1", name: "Dr. Müjde Ocak", email: credentials.email, role: "doktor" } as never;
        }
        return null;
      }
    })
  ],
  session: { strategy: "jwt" }
};

export const handler = NextAuth(authOptions);
