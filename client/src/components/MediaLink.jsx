export default function MediaLink (props) {
    let data = { ...props.props };

    return (
        <a 
            href={data.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="block w-7/8 rounded-3xl mx-auto h-min"
        >
            <div className="group flex items-center gap-6 p-8 mx-auto rounded-3xl bg-indigo-400/20 backdrop-blur-xl border border-white/25 hover:border-indigo-400 hover:bg-transparent duration-300 ease-in-out">
                {/* Fixed-width icon column */}
                <div className="w-1/4 flex justify-center shrink-0">
                    <img 
                        src={data.image} 
                        alt={data.name}
                        className="w-16 h-16 object-contain"
                    />
                </div>

                {/* Remaining space for text */}
                <p className="flex-1 text-white group-hover:text-indigo-200 text-shadow-xs text-shadow-indigo-200 text-2xl tracking-wide text-center text-nowrap">
                    {data.name}
                </p>
            </div>
        </a>
    );
};
