"use client"
import style from "./page.module.css"

// 16. print hello world
// export default function Udemy() {
//     console.log("21234");
  
//     return (
//       <div className={style.learn}>
//         Hello Next
//       </div>
//     );
//   }

// without custum component
// export default function Udemy(){
//     return(
//      <div>
//           <h1>Hello, Alice</h1>
//           <h1>Hello, Bob</h1>
//      </div>
//     );
// }


// Custom Component

  

// function Greeting({name}) {
//     return <h1>hello, {name}</h1>
// }

// export default function Page(){
//     return(
//         <div>
//             <Greeting name="As" />
//             <Greeting name="Suman" />
//         </div>
//     )

// }
 
// without prop but one  name pass

// function Greeting(){
//     const name="Alice"
//     return <h1>Hello, {name}</h1>
// }

// export default function Page(){
//     return(
//         <div>
//             <Greeting />
//         </div>
//     )
// }

// Multiple Names Without Props

// function Greeting(){
//     const names=["Alice", "Bob", "Charlie"];
//     return(
//       <div>
//         {names.map((name, index) => (
//         <h1 key={index}> hello, {name}</h1>
//       ))}
//       </div>
//     )
// }

// export default function Page(){
//     return (
//         <div>
//             <Greeting />
//         </div>
//     )
// }

// 19.Outputting dynamic value

// export default function page() {
//     const count="45";

//     return(
//         <div>
//         <p>The count is {count}</p>
//         </div>
//     );
// }

// 20.Reusing Component
// This is a reusable Card component + usage

// function Card({title}) {
//     return (
//         <div style={{border:"1px solid #ccc", padding:"1rem", margin:"0.5"}}>
//             <h2>{title}</h2>
//         </div>
//     );
// }

// export default function Page(){
//     return(
//        <div>
//          <Card title="A" />
//         <Card title="B" />
//         <Card title="C" />
//        </div>
//     )
// }

// Passing Data to Component with Props

// function Udemy({name}){
    
//     return(
//         <div>Hello Next {name}</div>
//     )

// }
// export default function Page(){
//     return(
//         <div>
//             <Udemy name="suman" />
//         </div>
//     )
// }
// event listner- changeBodyhandler() updates the state and logs the new value
// onClick
// onChange
// handleSubmit
// working with State
// import { useState } from 'react';
// export default function Page(){
// const[enterBody, setEnterBody] =useState("")

//     function changeBodyhandler(event){
//         console.log(event.target.value);
//         setEnterBody(event.target.value)
//     }
    

//     return(
//         <div className={style.learn}>
//             <div>
//                 <h1>
                    
//                 </h1>
//                 <form>
//                     <label htmlFor="body">Text</label>
//                     <textarea id="body" required rows={3} onChange={changeBodyhandler}></textarea>
//                 </form>
//                 <p>{enterBody}</p>
//             </div>

//         </div>
//     )
// }

//create a modal

// import { useState } from 'react';

// export default function HomePage() {
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const handleFormClick = (e: React.MouseEvent) => {
//     e.preventDefault(); // Prevent default form action
//     setIsModalOpen(true); // Open modal
//   };

//   const closeModal = () => setIsModalOpen(false);

//   return (
//     <div className="min-h-screen flex items-center justify-center">
//       <form  className="bg-gray-100 p-8 rounded shadow-lg">
//         <h2 className="text-xl font-bold mb-4">Click Anywhere on Form</h2>
//         <input
//           type="text"
//           placeholder="Enter something"
//           className="border p-2 w-full mb-4"
//         />
//         <button onClick={handleFormClick} type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
//           Submit
//         </button>
//       </form>

//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded shadow-lg w-96">
//             <h3 className="text-lg font-semibold mb-4">Modal Opened</h3>
//             <p>You clicked the form. This modal is outside the form.</p>
//             <button
//               onClick={closeModal}
//               className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// create modal and save data in data 

import { useEffect, useState } from "react";


export default function HomePage() {
  const [inputValue, setInputValue] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [savedData, setSavedData] = useState<string[]>([]);
  const[loading, setLoading] = useState(true)

  const firebaseURL =
    "https://react-expo1-default-rtdb.asia-southeast1.firebasedatabase.app/meetups.json";

  const handleFormClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

// post = send data to server
  const handleSave = async() => {  
    // Cleans the user input (removes spaces).
    const trimmed = inputValue.trim();
    // Ensures input is not empty before saving.
    if (trimmed !== ""){
      await fetch(firebaseURL,{
        method:"post",
        // data is sent to json
        headers: {"Content-Type":"application/json"},
        body:JSON.stringify({ text: trimmed})
      })

      setSavedData((prev) => [...prev, trimmed]);
      setInputValue("");
      setIsModalOpen(false);
    }

  };



 

  // This sends a GET request to the URL stored in firebaseURL.

// await waits for the response to be received before continuing.

// res stores the response object.


  useEffect(() => {
   const fetchData = async () => {
   try{
    const res = await fetch(firebaseURL);

    // Converts the JSON response body into a JavaScript object.
    // data now holds the Firebase response in object form.
  // Convert Firebase object to array
    const data =  await res.json();
    // Declares a new array loaded that will store string values.
    const loaded: string[] = []
    // iterate it on all key 
    for (const key in data) {
      // for each key access. it access data[key].text and add that value to loaded array
      loaded.push(data[key].text);
    }
    setSavedData(loaded);
  }
  catch(error)
  {console.error("Error fetching data:", error)

  } finally {
    setLoading(false)
  }
   }
fetchData();
  }, []);


  return (
    <div className="min-h-screen flex-col flex items-center justify-center">
      <button onClick={handleFormClick}>Open Modal</button>

      {loading ? (<div>Loading...</div>):(
      savedData.length > 0 && (
        <div className="mt-4">
          <strong>Saved:</strong>
          <ul>
            {savedData.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
          )
      )}

      {isModalOpen && (
        <div className="mt-4 flex flex-col items-center space-y-2">
          <input
            type="text"
            placeholder="Enter your secret conversion"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="border p-2"
          />
          <div className="space-x-2">
            <button onClick={handleSave} className="bg-blue-500 text-white px-3 py-1 rounded">
              Save
            </button>
            <button onClick={closeModal} className="bg-gray-500 text-white px-3 py-1 rounded">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}



