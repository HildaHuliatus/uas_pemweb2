import Sidebar from "@/components/Sidebar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-100">

      <Sidebar />

      <main className="flex-1 overflow-hidden">
        {children}
      </main>

    </div>
  );
}