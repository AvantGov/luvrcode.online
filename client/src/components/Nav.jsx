// depends 

const Nav = () => {

    return (
        <div className="w-full p-4 fixed top-0 flex items-center justify-between bg-gray-800/50 bg-blur-xl">
            <img
                src="./favicon.png"
                className="w-10 h-auto"
            />

            <div className="flex items-center gap-8">
                <a 
                    href="https://google.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-bold text-white hover:underline transition duration-150"
                >
                        Home
                </a>
                <a 
                    href="https://google.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-bold text-white hover:underline transition duration-150"
                >
                        Music
                </a>
                <a 
                    href="https://google.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-bold text-white hover:underline transition duration-150"
                >
                        Press
                </a>
                <a 
                    href="https://google.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-bold text-white hover:underline transition duration-150"
                >
                        Social
                </a>
            </div>
        </div>
    )
};

export default Nav;
