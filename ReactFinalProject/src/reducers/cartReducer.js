export const cartReducer=(state,action)=>{

switch(action.type)
{
case "INCREASE":

return state.map((item)=>{
if(item.id===action.id)
{
return {...item,qty:item.qty+1}
}
else
{
return item
}
})

case "DECREASE":

return state.map((item)=>{
if(item.id===action.id)
{
return {
...item,
qty:item.qty>1 ? item.qty-1 : 1
}
}
else
{
return item
}
})

default:
return state
}
}