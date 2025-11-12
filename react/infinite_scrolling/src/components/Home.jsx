import React, { useState, useEffect } from "react";
import MovieComponent from "./MovieComponents";


const Home = () => {
    const [card, setCard] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const handleinfiniteScroll = async () => {
        console.log("scrollHeight" + document.documentElement.scrollHeight);
        console.log("innerHeight" + window.innerHeight);
        console.log("scrollTop" + document.documentElement.scrollTop);
        try{    
            // prevent triggering while a load is already in progress
            if (loading) return;

            if (
                window.innerHeight + document.documentElement.scrollTop + 1 >=
                document.documentElement.scrollHeight
            ) {
                setPage((prevPage) => prevPage + 1);
            }
            const scrollHeight = document.documentElement.scrollHeight;
        } catch (error) {
            console.log("error while fetching", error);
        }
    };



    // Generate synthetic image items using picsum.photos seeds so infinite scrolling never runs out
    const getCardData = async () => {
        try {
            setLoading(true);

            // create 9 new items per page using a stable seed so images are unique
            const items = Array.from({ length: 9 }).map((_, i) => {
                const seed = `${page}-${i}-${Date.now()}`; // include timestamp to reduce duplicates
                return {
                    id: `${page}-${i}`,
                    title: `Image ${page}-${i}`,
                    seed,
                };
            });

            // append to existing cards
            setCard((prev) => [...prev, ...items]);
        } catch (err) {
            console.error("error generating images", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getCardData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page]);
   
    useEffect(() => {
        window.addEventListener("scroll", handleinfiniteScroll);
        return () => window.removeEventListener("scroll", handleinfiniteScroll);
    }, []);
    return (
        <>
        <MovieComponent movieInfo={card} />
        </>
    );
};
export default Home;