import React from 'react'

const Newsitem=(props)=> {
    
        let { title, description, imageUrl, newsUrl ,author,date} = props;
        return (
            <div>
                <div className="card" >
                    <img src={!imageUrl ? "https://static.toiimg.com/thumb/msid-109777180,width-1070,height-580,imgsize-1488490,resizemode-75,overlay-toi_sw,pt-32,y_pad-40/photo.jpg" : imageUrl} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">{title}...</h5>
                        <p className="card-text">{description}...</p>
                        <a href={newsUrl} target="_blank"  rel="noreferrer" className="btn btn-sm btn-dark">Read more</a>
                        <p className="mt-3 card-text"><small className="text-muted">By {author} on {new Date(date).toGMTString()}</small></p>
                    </div>
                </div>
            </div>
        )
}
export default Newsitem
