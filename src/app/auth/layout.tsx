

export default function ShopLayout({ children }: {
    children: React.ReactNode;
}) {
    return (
        <main className="bg-amber-800-400 min-h-screen">
            { children }
        </main>
    );
}


