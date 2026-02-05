import { useState } from "react";
function App() {
  
  const [content, setContent] = useState("");
  const [expiredAt, setExpiresAt] = useState("");
  const [max_views, setMaxViews] = useState("");
  const [resData, setResData] = useState(null);
  const [create, setCreate] = useState(true);

  const handleSubmit = async () => {
    if (content) {
      const payload = {
        content,
        expiredAt: expiredAt ? parseInt(expiredAt) : null,
        max_views: max_views ? parseInt(max_views) : null,
      };

      console.log(payload);
      
      try {
        const response = await fetch(
          `https://paste-bin-b.vercel.app/api/pastes`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
          }
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();
        setResData(data);
        // Optionally, you can clear the form or show a success message here
      } catch (error) {
        console.error("Error creating paste:", error);
        // Optionally, you can show an error message to the user here
      }
      setContent("");
      setMaxViews("");
      setExpiresAt("");
      setTimeout(() => {
        setCreate(prev => false)
      }, 3000);
    } else {
      alert("enter your content");
    }
  };

  function copytext(){
  
    window.navigator.clipboard.writeText(resData.url)
    .then(() => {
      console.log("Copied to clipboard!");
    })
    .catch(err => {
      console.error("Failed to copy:", err);
    });
  }

  return (
    <>
    
      <h1 style={{ textAlign: "center" }}>Create New Paste</h1>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent:"center",
          alignItems:"center",
          gap: "30px",
          width: "300px",
          margin: "auto",
          marginTop: "50px",
        }}
      >
        <textarea
          type="textarea"
          placeholder="Type something..."
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{
            height: "250px",
            border: "0.2px solid gray",
            borderRadius: "10px",
            padding: "5px",
            fontSize: "18px",
            width:'530px',
            
          }}
        />
        <div style={{
          display:"flex",
          flexDirection:"row",
          gap:"20px"
        }}>
        <input
          type="number"
          placeholder="Expire seconds (optional)"
          value={expiredAt >= 0? expiredAt:0}
          onChange={(e) => setExpiresAt(e.target.value)}
          style={{
            height: "30px",
            border: "0.2px solid gray",
            borderRadius: "4px",
            padding: "5px",
            fontSize: "18px",
          }}
        />
        <input
          type="number"
          placeholder="max views (optional)"
          value={max_views}
          onChange={(e) => setMaxViews(e.target.value)}
          style={{
            height: "30px",
            border: "0.2px solid gray",
            borderRadius: "4px",
            padding: "5px",
            fontSize: "18px",
            
          }}
        /></div>
        <button
          onClick={handleSubmit}
          style={{
            height: "30px",
            width:"200px",
            border: "none",
            borderRadius: "2px",
            paddingRight: "10px",
            fontSize: "18px",
            backgroundColor: "teal",
            color:"white",
            
          }}
        >
          Create
        </button>
      
      {resData && (
        <div style={{textAlign: "center", display:"flex", flexDirection:"column", gap:"30px", justifyContent:"conter", alignItems:"center"}}>
          {create && <h3>Content Created!</h3>}
          <a href={resData.url} target="_blank" style={{
              textDecoration:"none",
              backgroundColor:"green",
              color:"white",
              padding:"5px",
              borderRadius:"3px"
            }}>
              {resData.url}
            
          </a>
          <button onClick={copytext}
            style={{
            height: "30px",
            width:"200px",
            border: "none",
            borderRadius: "2px",
            paddingRight: "10px",
            fontSize: "18px",
            backgroundColor: "teal",
            color:"white",
            
          }}>copy link</button>
        </div>
      )}</div>
    
    
    </>
  )
}

export default App
