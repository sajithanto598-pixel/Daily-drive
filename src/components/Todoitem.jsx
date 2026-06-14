function Todoitem (props){
    
        const activityArr = props.activityArr;
        const setActivity = props.setActivity;

        function handleDelete(deleteid){
            const temparr = activityArr.filter(function(item){
                if(item.id === deleteid)
                {
                    return false
                }
                else{
                    return true
                }
            })
                setActivity(temparr)
        }
  
    return(

        <div className = "flex justify-between">
        <p>{props.index+1}.{props.item.activity}</p>
        <button className = "text-red-500" onClick = {()=>handleDelete(props.id)}>Delete</button>
        </div>
    )
}
export default Todoitem;