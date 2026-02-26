export default function Footer() {
    return (
        <footer className="bg-bg-dark text-text-muted py-12 text-sm">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h3 className="font-serif text-2xl text-text-inverse mb-4">CircuMet</h3>
                    <p className="max-w-xs">
                        The intelligent Life Cycle Assessment platform for a sustainable metals industry.
                    </p>
                </div>

                <div>
                    <h4 className="text-text-inverse font-medium mb-4">Supported SDGs</h4>
                    <ul className="space-y-2">
                        <li>SDG 9: Industry, Innovation & Infrastructure</li>
                        <li>SDG 12: Responsible Consumption</li>
                        <li>SDG 13: Climate Action</li>
                        <li>SDG 17: Partnerships for the Goals</li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-text-inverse font-medium mb-4">Legal</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-text-inverse transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-text-inverse transition-colors">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-text-inverse transition-colors">Data Processing Addendum</a></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-text-muted/20 flex flex-col md:flex-row justify-between items-center gap-4">
                <p>© {new Date().getFullYear()} CircuMet. All rights reserved.</p>
                <p>Team Attack on Syntax · Sustainability & Green Tech</p>
            </div>
        </footer>
    );
}
