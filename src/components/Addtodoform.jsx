import {useState} from "react";

function Addtodoform(props) {

    const activityArr = props.activityArr;
    const setActivity = props.setActivity;

    const[newActivity,setNewactivity] = useState ("")
    function handleChange(evt){
        setNewactivity(evt.target.value)
    }
    function addActivity(){
        setActivity([...activityArr,{id:activityArr.length+1,activity:newActivity}])
    }

    return (
        <div className="mt-5">
            <input value = {newActivity} onChange = {handleChange} type="text" className="border border-black bg-transparent" placeholder="Next Activity?"></input>
            <button onClick = {addActivity} className="bg-black text-white  p-1 border border-black ">Add</button>
        </div>
    )
}
export default Addtodoform;