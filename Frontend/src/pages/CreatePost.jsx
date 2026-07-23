import { useState } from "react"
import { useNavigate } from "react-router"
import axios from "axios"

function CreatePost() {
    const navigate = useNavigate()
    const [fileName, setFileName] = useState("")
    const [loading, setLoading] = useState(false)

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setFileName(file.name)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        const formData = new FormData(e.target)

        try {
            await axios.post("http://localhost:4000/create-post", formData)
            navigate("/View")
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="create-post-wrapper">
            <div className="create-post-section">
                <h2>Create a Post</h2>

                <form onSubmit={handleSubmit}>
                    <label className="file-upload">
                        <span>{fileName ? fileName : "Click to upload an image"}</span>
                        <input
                            type="file"
                            name="image"
                            accept="image/*"
                            onChange={handleImageChange}
                            required
                        />
                    </label>

                    <input
                        type="text"
                        name="description"
                        placeholder="Enter Caption"
                        required
                    />

                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? "Posting..." : "Submit"}
                    </button>
                </form>

                <button className="btn-secondary" onClick={() => navigate("/View")}>
                    See Post
                </button>
            </div>
        </div>
    )
}

export default CreatePost