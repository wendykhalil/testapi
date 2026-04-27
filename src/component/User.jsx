import  { useEffect, useState } from 'react'
import axios from 'axios'
import './User.css'

function User() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios("https://jsonplaceholder.typicode.com/users")
        setData(res.data)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [])

  if (loading) return <p className="loading">Loading...</p>

  return (
    <ul className="user-list">
      {data.map((user) => (
        <li key={user.id} className="user-item"><span className="user-name">{user.name}</span></li>
      ))}
    </ul>
  )
}

export default User