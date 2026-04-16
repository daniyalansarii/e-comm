import React, { createContext, useState } from 'react'
import { dummydata } from '../dummydata'
export const dataContext = createContext()

function UserContext({children}) {

    const [input, setInput] = useState("")
    const [cate, setCate] = useState(dummydata)

    let data = {
        input,setInput,cate,setCate
    }

  return (
    <dataContext.Provider value={data}>
      {children}
    </dataContext.Provider>
  )
}

export default UserContext
