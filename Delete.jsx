import React from "react";
import {useState} from "react";
import axios from "axios";
import "./Send.css";
function Delete() {
    const [id,setId] = useState("");
    function sendPost(e) {
        e.preventDefault();
    axios.delete("https://jsonplaceholder.typicode.com/posts/"+id).then(res=>alert(res.status));
        
    }
    return (
        <div className="send">
            <h2>Delete Message  </h2>
            <form onSubmit={sendPost}>
                <label htmlFor="id">Post ID:</label>
                <input type="number" value={id} onChange={(e) => setId(e.target.value)} />
                <button type="submit">Delete</button>

            </form>
        </div>
    );

}
export default Delete;