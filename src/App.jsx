import {useState} from "react"
import { initialStudents } from "./data"




const App = () => {
    
    const [search,setSearch] = useState("")
    const [sortOrder,setSortOrder] = useState("")

    const activeCount = initialStudents.filter((student) => {
      student.status === "active"
    }).length

    const inactiveCount = initialStudents.filter((student) => {
      student.status === "inactive"
    }).length
    
    const filteredStudents =  initialStudents.filter((student) => {
          const matchedName = student.name.toLowerCase().includes(search.toLowerCase())
          
           const sortedStudents = [...filteredStudents].sort((a,b) => {
              if (sortOrder === "low-high"){
                return a.marks - b.marks;
              }
              else if (sortOrder === "high-low"){
                return b.marks - a.marks
              }
              return 0

          })
          return matchedName   
    })

    return(
      <>
        <h1>Student Dashboard</h1>

        <input
          type="text"
          placeholder="search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        >
        </input>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)} 
        > 
        <option value="low-high">low-high</option>
        <option value="high-low">high-low</option>

        </select>
        
        {sortedStudents.length === 0 ? (
          <p>No student Available</p>
        ):(
          <table border={"10"}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Marks</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {sortedStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.marks}</td>
                  <td>{student.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div>
          <h3>Total Students: {initialStudents.length}</h3>
          <h3>Active Students: {activeCount}</h3>
          <h3>InActive Students:{inactiveCount}</h3>

        </div>
      </>  
    )
}
export default App