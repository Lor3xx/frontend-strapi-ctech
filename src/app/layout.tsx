import type { Metadata } from "next";
import "../styles/globals.css";
import { Roboto } from 'next/font/google';
import App from "next/app";
import AppFooter from "@/components/AppFooter";
import AppNavbar from "@/components/AppNavbar";

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const metadata : Metadata = {
  title: {
    default: "C Tech",
    template: "%s | C Tech",
  },
  description: "Descrizione globale",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
        lang="en"
        >

        <head>
            <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
            />
        
        </head>

        <body className="min-h-full flex flex-col">
            
            <main>
                <AppNavbar />
                {children}
                <AppFooter />
            </main>



        </body>
        </html>
    );
}
