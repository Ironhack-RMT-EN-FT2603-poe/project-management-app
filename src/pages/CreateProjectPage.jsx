import { useState } from "react";
import axios from "axios"; // used for calling the API
import { useNavigate } from "react-router-dom";

function CreateProjectPage() {

  const navigate = useNavigate()

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async(e) => {
    e.preventDefault();
    
    const body = {
      title: title,
      description: description
    }
    
    try {
      // call the API here to create one project...
      const response = await axios.post("https://project-management-api.edu.ironhack.com/projects", body)
      console.log("new project created!")

      navigate("/projects")
      
    } catch (error) {
      console.log(error)
      //todo proper error handling here
    }
  };  

  return (
    <div className="CreateProjectPage">
      <h3>Add Project</h3>

      <form onSubmit={handleSubmit}> 
        <label>Title:</label>
        <input
          type="text"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Description:</label>
        <textarea
          type="text"
          name="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default CreateProjectPage;