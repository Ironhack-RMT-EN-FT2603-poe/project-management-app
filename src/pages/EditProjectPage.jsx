import { useState, useEffect } from "react";
import axios from "axios"; // used for calling the API
import { useParams, useNavigate } from "react-router-dom";

function EditProjectPage() {

  const navigate = useNavigate()

  const { projectId } = useParams() // destructuring the project id from dynamic params (see App.jsx => :projectId)
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    getData()
  }, [])

  const getData = async() => {

    try {
      
      const response = await axios.get(`https://project-management-api.edu.ironhack.com/projects/${projectId}`)
      console.log(response.data)

      setTitle(response.data.title)
      setDescription(response.data.description)

    } catch (error) {
      console.log(error)
    }

  }

  const handleFormSubmit = async(e) => {
    e.preventDefault();

    const body = {
      title: title,
      description: description
    }

    try {
      // call the API here to edit one project...
      const response = await axios.put(`https://project-management-api.edu.ironhack.com/projects/${projectId}`, body)

      navigate(`/projects/${projectId}`)
      
    } catch (error) {
      console.log(error)
      //todo proper error handling here 
    }
  };

  const deleteProject = async() => {
    try {
      // call the API here to delete one task...
      const response = await axios.delete(`https://project-management-api.edu.ironhack.com/projects/${projectId}`)
      navigate("/projects")
    } catch (error) {
      console.log(error)
      //todo proper error handling here
    }
  }; 

  return (
    <div className="EditProjectPage">
      <h3>Edit the Project</h3>

      <form onSubmit={handleFormSubmit}>
        <label>Title:</label>
        <input
          type="text"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Description:</label>
        <textarea
          name="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Update Project</button>
      </form>

      <button onClick={deleteProject}>Delete Project</button>      
    </div>
  );
}

export default EditProjectPage;
