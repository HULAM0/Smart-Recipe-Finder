
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";

import Navbar from "./components/Navbar";

export const metadata = {
    title: "Recipe Finder",
    description: "Find and manage your favorite recipes"
};

function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <Navbar />
                {children}
            </body>
        </html>
    );
}

export default RootLayout;
