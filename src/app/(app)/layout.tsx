import TopNavBar from "@/components/layout/TopNavBar";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <TopNavBar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-12 pt-24 pb-12">
        {children}
      </main>
    </>
  );
}

