import "./globals.css";

export const metadata = {
  title: "Rohit's Run - Escape the Labyrinth",
  icons: "/ghost.svg",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
