

const input = document.getElementById("inputItme")
const sendBtn = document.getElementById("sendBtn")

const contentContainer= document.getElementsByClassName("show-content");
const todolist=document.getElementsByClassName("todo-list")


 

let todoArray=[]


 
sendBtn.addEventListener("click",(e)=>{
  
  e.preventDefault()
  let valueIn=input.value;
  
  
  if(!valueIn){
    return  alert("Type anything")
  }

   let userData={
     value:valueIn,
     id:Date.now()
   }
   todoArray.push(userData)

   valueIn=""
   input.value=""

   
   showTodoContent()
    
   

 
})
 
function showTodoContent(){

  
     contentContainer[0].innerHTML=""
     contentContainer[0].style.display='flex'
     todoArray.forEach((item)=>{

      const divElem= document.createElement("div")
         const spanElem= document.createElement("span")
         const closeElem= document.createElement("span")
         const editEle= document.createElement("span")

         divElem.classList.add("todo-list","llll")
         closeElem.classList.add('close')
         editEle.classList.add("edit")

         spanElem.innerText=item?.value
         closeElem.id=item?.id
         closeElem.innerText='X'
         editEle.innerText='@'



         //delete handler
         closeElem.addEventListener('click',()=>{
          removeItme(item.id)
         })

         //edit hanhler
         editEle.addEventListener("click",()=>{
           editHandler(item.id)
         })

         divElem.appendChild(spanElem)
         divElem.appendChild(closeElem)
         divElem.appendChild(editEle)

      
       contentContainer[0].appendChild(divElem)
       
         
     })
    

}

function editHandler(id){

    const isEdit=prompt("You can edit")
   
    if(!isEdit) return
 
   const hhhhh= todoArray.filter((item)=>item?.id==id)

   hhhhh[0].value=isEdit
   showTodoContent()
}


function removeItme(id){

  

 const filterAr = todoArray.filter((item)=>item.id!==id)

  todoArray=filterAr
  if(todoArray.length < 1){
    contentContainer[0].style.display='none'
  }else{
     showTodoContent()
  }

  }


 



    
   

    
   
    
     
     
     

  






