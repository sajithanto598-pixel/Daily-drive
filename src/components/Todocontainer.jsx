import Addtodoform from "./Addtodoform"
import Todolist from "./Todolist"
import {useState} from "react";

function Todocontainer() {
    const [activityArr,setActivity] = useState([
        {
            id:1,
            activity:"Go for a Walk"
        },
        {
            id:2,
            activity:"Take a shower"
        },
        {
            id:3,
            activity :"Workout for an hour"
        }
    ])

    return (
        <div>
            <h1 className="text-3xl font-medium">Manage Activities</h1>
            <div className = "flex gap-11 flex-wrap">
               <Addtodoform activityArr={activityArr} setActivity={setActivity}></Addtodoform>
               <Todolist activityArr={activityArr} setActivity={setActivity}></Todolist> 
            </div>
        </div>

    )
}
export default Todocontainer;