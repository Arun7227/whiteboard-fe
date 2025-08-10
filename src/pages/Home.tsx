import React, { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const Home = () => {
    const auth=useContext(AuthContext)
    const user=auth?.user
  return (
    <div className="text-3xl font-semibold text-center my-14">welcome {user.name}</div>
  )
}

export default React.memo(Home)