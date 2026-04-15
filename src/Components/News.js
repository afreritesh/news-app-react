// import React, { useState,useEffect } from 'react'
// import Newsitem from './Newsitem'
// import Spinner from './Spinner';
// // import PropTypes from 'prop-types'
// import InfiniteScroll from 'react-infinite-scroll-component';

// const News =(props) =>{
// const [articles, setarticles] = useState([]); 
// const [loading, setloading] = useState(true);
// const [page, setpage] = useState(1);
// const [totalResults, settotalResults] = useState(0);
 
// const fetchMoreData = async () => {
//     setloading(false);
//     setpage(page+1);
//     let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&page=${page}&category=${props.category}&apiKey=c1865beafb034161966a2fd4e17648b5&pageSize=${props.pageSize}`;
//     setloading(true);
//     let data = await fetch(url);
//     let parsedData = await data.json();
//     console.log(parsedData);
//     setarticles(articles.concat(parsedData.articles));
//     settotalResults(parsedData.totalResults);
//     setloading(false);
//     setpage(page+1);
// }

//     useEffect(() => {
//         fetchMoreData();
//         // props.setProgress(10);
//         // let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&page=${page}&category=${props.category}&apiKey=c1865beafb034161966a2fd4e17648b5&pageSize=${props.pageSize}`;
//         // setloading(parsedData.loading)
//         // let data = await fetch(url);
//         // props.setProgress(30);
//         // let parsedData = await data.json();
//         // props.setProgress(70);
//         // console.log(parsedData);
//         // setarticles(parsedData.articles);
//         // settotalResults(parsedData.totalResults);
//         // setloading(false);
//         // setpage(page+1);
//         // props.setProgress(100);
//     }, [])

//     const handlePrev = async () => {
//         let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&page=${page}&category=${props.category}&apiKey=c1865beafb034161966a2fd4e17648b5&page=${page - 1}&pageSize=${props.pageSize}`;
//         setloading(true);
//         let data = await fetch(url);
//         let parsedData = await data.json();
//         console.log(parsedData);
//         setpage(page-1);
//         setarticles(parsedData.articles);
//         setloading(false);
    
//     const handleNext = async () => {
//         if (!(page + 1 > Math.ceil(totalResults / props.pageSize))) {
//             setloading(true);
//             let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&page=${page}&category=${props.category}&apiKey=c1865beafb034161966a2fd4e17648b5&page=${page + 1}&pageSize=${props.pageSize}`;
//             let data = await fetch(url);
//             let parsedData = await data.json();
//             console.log(parsedData);
//             setpage(page+1);
//             setarticles(parsedData.articles);
//             setloading(false);
//         }
//     }

//         return (
//             <div className="text-center container my-3">
//                 <div className="container mb-3">
//                     <h1>NewsNova - Top HeadLines</h1>
//                 </div>

//                 <InfiniteScroll
//                     dataLength={articles.length}
//                     next={fetchMoreData}
//                     hasMore={articles.length !== totalResults}
//                     loader={<Spinner/>}
//                 >
//                     <div className="container">
//                         {loading && <Spinner />}
//                         {/* !loading &&  */}
//                         {<div className="row">
//                             {articles.map((element) => {
//                                 return <div className="col-md-4" key={element.url}>
//                                     <Newsitem title={element.title ? element.title.slice(0, 40) : ""} description={element.description ? element.description.slice(0, 85) : ""} imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} />
//                                 </div>
//                             })}
//                         </div>}
//                     </div>s
//                 </InfiniteScroll>
//             </div>
//         )
//     }
// }
// export default News

//     // news.defaultProps = {
//     //      country : 'in',
//     //      pageSize : 8,
//     //      category : 'general'
//     // }
//     // news.PropTypes = {
//     //     country : PropTypes.string,
//     //     pageSize : PropTypes.number,
//     //     category : PropTypes.string
//     // }


import React, { useState, useEffect } from 'react';
import Newsitem from './Newsitem';
import Spinner from './Spinner';
import InfiniteScroll from 'react-infinite-scroll-component';

const News = (props) => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);

    useEffect(() => {
        fetchMoreData();
        // eslint-disable-next-line
    }, []);

    const fetchMoreData = async () => {
        setLoading(true);
        props.setProgress(10);
        let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&page=${page}&category=${props.category}&apiKey=c1865beafb034161966a2fd4e17648b5&pageSize=${props.pageSize}`;
        let data = await fetch(url);
        props.setProgress(30);
        let parsedData = await data.json();
        setArticles([...articles, ...parsedData.articles]);
        setTotalResults(parsedData.totalResults);
        setLoading(false);
        setPage(page + 1);
        props.setProgress(100);
    }

    // const handlePrev = async () => {
    //     let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&page=${page}&category=${props.category}&apiKey=c1865beafb034161966a2fd4e17648b5&page=${page - 1}&pageSize=${props.pageSize}`;
    //     let data = await fetch(url);
    //     let parsedData = await data.json();
    //     setPage(page - 1);
    //     setArticles(parsedData.articles);
    // }

    // const handleNext = async () => {
    //     if (!(page + 1 > Math.ceil(totalResults / props.pageSize))) {
    //         setLoading(true);
    //         let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&page=${page}&category=${props.category}&apiKey=c1865beafb034161966a2fd4e17648b5&page=${page + 1}&pageSize=${props.pageSize}`;
    //         let data = await fetch(url);
    //         let parsedData = await data.json();
    //         setPage(page + 1);
    //         setArticles([...articles, ...parsedData.articles]);
    //         setLoading(false);
    //     }
    // }

    return (
        <div className="text-center container my-3">
            <div className="container mb-3">
                <h1>NewsNova - Top Headlines</h1>
            </div>

            <InfiniteScroll
                dataLength={articles.length}
                next={fetchMoreData}
                hasMore={articles.length !== totalResults}
                loader={<Spinner />}
            >
                <div className="container">
                    {loading && <Spinner />}
                    {/* !loading &&  */}
                    {
                        <div className="row">
                            {articles.map((element, index) => (
                                <div className="col-md-4" key={index}>
                                    <Newsitem
                                        title={element.title ? element.title.slice(0, 40) : ""}
                                        description={element.description ? element.description.slice(0, 85) : ""}
                                        imageUrl={element.urlToImage}
                                        newsUrl={element.url}
                                        author={element.author}
                                        date={element.publishedAt}
                                    />
                                </div>
                            ))}
                        </div>
                    }
                </div>
            </InfiniteScroll>
        </div>
    );
}

export default News;
