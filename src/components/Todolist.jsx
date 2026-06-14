import {  useState } from "react";
import Todoitem from "./Todoitem";

function Todolist(props) {

   const activityArr = props.activityArr;
   const setActivity = props.setActivity;

    return (
        <div className="bg-[#BDB4EA] flex-grow p-2 border rounded-md">
            <h1 className="text-3xl font-medium mb-5">Today's Activity</h1>

            {activityArr.length==0?<p>You haven't added Anything Yet</p>:""}
          {
            activityArr.map(function(item,index){
                return <Todoitem id={item.id} activityArr = {activityArr} setActivity = {setActivity}  item = {item} index = {index}/>
            })
          }

        </div>
    )
}
export default Todolist;