import { useState } from "react"

function Counter(){
    const [count, setCount] = useState(0)
    const [user, setUser] = useState({name: "Anas", age: 22})
return (
    <>
    <h2>Counter: {count}</h2>
    <h2>age: {user.age} {user.name}</h2>
    <button onClick={() => {
        //Use a callback within setState to access the previous value
        //spread all the properties of prev object into the new object
        //Change the property that you want to change
    setUser((prevUser) => ({
       ...prevUser, 
       age: prevUser.age + 1
    }))
    
    }}
        >Increment</button>

    <button onClick={() => {
        setUser((prevUser) => ({
            ...prevUser,
            age: prevUser.age -1
        }))
    }}>
        
        Decrement</button>
    <button onClick={() => setCount(0)}>Reset</button>
    </>
)
}

export default Counter