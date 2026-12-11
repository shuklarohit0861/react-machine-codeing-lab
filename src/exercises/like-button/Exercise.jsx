import { useState } from "react";
import "./like-button.css";

export default function Exercise({likeCount = 10, dislikeCount = 10}) {
    const [likes, setLikes] = useState(likeCount);
    const [dislikes, setDislikes] = useState(dislikeCount);
    const [vote, setVote] = useState(null);
    const likeDislike = (e) => {
        if(e.target.id === vote) return;
        if(e.target.id === "likes") {
            setLikes(prev => prev + 1);
            if(vote === "dislikes") {
                setDislikes(prev => Math.max(0, prev - 1));
            }
            setVote("likes");
        } else {
            setDislikes(prev => prev + 1);
            if(vote === "likes") {
                setLikes(prev => Math.max(0, prev - 1));
            }
            setVote("dislikes");
        }       
        
    }
    return (
        <div>
       <h2>
        likes and dislikes
       </h2>
       <button className="like-button" id="likes" aria-label="Like" aria-pressed={vote === "likes"} onClick={likeDislike}>Likes: {likes}</button>
       <button className="like-button" id="dislikes" aria-label="Dislike" aria-pressed={vote === "dislikes"} onClick={likeDislike}>Dislikes: {dislikes}</button>
        </div>
    );
}
  