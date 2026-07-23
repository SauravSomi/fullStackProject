import { useEffect, useState } from "react"
import axios from "axios"

function ViewPost() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await axios.get("http://localhost:4000/post")
                console.log(response)
                setPosts(response.data.posts)
            } catch (err) {
                console.log(err)
            }
        }

        fetchPosts()
    }, [])

    return (
        <div className="view-post-section">
            {posts.length > 0 ? (
                posts.map((data, index) => (
                    <div className="card-section" key={data._id}>
                        <img src={data.image} alt="post" />
                        <p>{data.description}</p>
                    </div>
                ))
            ) : (
                <div className="no-post">
                    <p>No Post Found</p>
                </div>
            )}
        </div>
    )
}

export default ViewPost