// depends 

const MediaLink = (props) => {

    let data = {...props.props};
    console.log(data)

    return(
        <a 
            href={data.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-full h-auto border-2 border-red-500"
        >
            <div className="w-full h-full flex items-center justify-between gap-4 p-8">
                <img src={data.image} className="w-12 h-12"/>
                <span className="text-white font-bold text-lg w-full text-center">{data.name}</span>
            </div>
        </a>
    )
};

export default MediaLink;