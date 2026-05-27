import React,{useState} from "react";
import axios from "axios";
import "./Send.css";
function Update() {
    const[userId,setUserId] = useState("");
    const[title,setTitle] = useState("");
    const[body,setBody] = useState("");
    const [id,setId] = useState("");
    function sendPost(e) {
        e.preventDefault();
    const formdata={
            userId:userId,
            title:title,
            body:body};
    axios.put("https://jsonplaceholder.typicode.com/posts/"+id,formdata).then(res=>alert(res.status));
        
    }
    return (
        <div className="send">
            <h2>Update Message  </h2>
            <form onSubmit={sendPost}>
                <label htmlFor="user-id">User ID:</label>
                <input type="number" value={userId} onChange={(e) => setUserId(e.target.value)} />
                <label htmlFor="id">Post ID:</label>
                <input type="number" value={id} onChange={(e) => setId(e.target.value)} />
                <label htmlFor="">Title</label>
                <input type="text" 
                value={title}
                onChange={(e)=>{setTitle(e.target.value)}} />
                <label htmlFor="">Body</label>
                <textarea 
                value={body}
                onChange={(e)=>{setBody(e.target.value)}} />
                <button type="submit">Update</button>

            </form>
        </div>
    );
}
export default Update;