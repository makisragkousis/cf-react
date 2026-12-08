import Header from "@/components/Header.tsx";
import Footer from "@/components/Footer.tsx";

interface LayoutProps {
    children: React.ReactNode
    pageTitle: string;
}

const Layout = ({ children, pageTitle }: LayoutProps) => {
    return (
        <>
            <Header/>
            <div className="bg-cf-gray text-white text-center py-2 pt-24">{pageTitle}</div>
            <main className="container mx-auto min-h-[95vh] pb-24">{children}</main>
            <Footer/>
        </>
    )
}
export default Layout;