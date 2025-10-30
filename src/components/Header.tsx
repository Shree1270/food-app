

export const Header = () => {


    return (
        <nav className="fixed top-0 z-50 w-full transition-all duration-300 bg-white backdrop-blur-sm border-b border-gray-300 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
                    <div className="flex items-center gap-2 group cursor-pointer">
                        <div>
                            <img src="https://img.freepik.com/premium-vector/restaurant-logo-vector_1294175-5661.jpg?ga=GA1.1.2000177795.1761799182&semt=ais_hybrid&w=740&q=80" alt="food-logo"
                                className="w-7 h-7 md:w-8 md:h-8 lg:w-10 lg:h-10"
                            />
                        </div>

                        <span className="text-red text-sm md:text-xl lg:text-2xl font-medium">Snacky</span>
                    </div>
                

                <div className="flex items-center space-x-4 font-medium md:space-x-6 text-sm md:text-xl lg:text-2xl">
                    <a href="#" className="text-gray-700 hover:text-black">Home</a>
                    <a href="#" className="text-gray-700 hover:text-black">About</a>
                    <a href="#" className="text-gray-700 hover:text-black">Contact</a>
                    <a href="#" className="text-gray-700 hover:text-black">Cart</a>
                </div>
                </div>
            </div>
        </nav>
    )
}
