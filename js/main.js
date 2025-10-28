var bookInput= document.getElementById("namebook")
var urlInput=document.getElementById("urlbook")
var searchInput=document.getElementById("searchbook")




var allSites=[]


var inputRegex = {
  name: /^[A-Z][a-z]{3,10}$/,
url:/https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)/
};



if(localStorage.getItem("arr")!=null){
allSites= JSON.parse(localStorage.getItem("arr"))
display()
}


function addBook(){

if(validInput(inputRegex.name,bookInput)&&
 validInput(inputRegex.url,urlInput) 
){
  var newBook={

bookName:bookInput.value,
bookUrl:urlInput.value

}
allSites.push(newBook)
display()
reset()
}


localStorage.setItem("arr",JSON.stringify(allSites))

}

function display(){
var cartona="";

for(var i=0; i < allSites.length; i++){
cartona+=`<tr>
  <td class="py-3">${i+1}</td>
<td>${allSites[i].bookName}</td>
<td> <button onclick="visite(${i})" class="btn btn1"><i class="fa-solid fa-eye text-white me-2"></i>Visite</button></td>
<td> <button onclick="deleteItem(${i})" class=" btn btn2"><i class="fa-solid fa-trash text-white me-2"></i> Delete</button></td>


</tr>`

}
document.getElementById("my-rows").innerHTML=cartona;

}

function deleteItem(index){

allSites.splice(index,1)
localStorage.setItem("arr" ,JSON.stringify(allSites))
 display()
}
function visite(index){
window.open(allSites[index].bookUrl)
}

function reset(){

  bookInput.value="",
urlInput.value=""
bookInput.classList.remove("is-invalid")
bookInput.classList.remove("is-valid")
urlInput.classList.remove("is-invalid")
urlInput.classList.remove("is-valid")
}
function Update(){


}


function validInput(inputRegex, inputElement) {
  if (inputRegex.test(inputElement.value)) {
    inputElement.classList.add("is-valid");
    inputElement.classList.remove("is-invalid");
      inputElement.nextElementSibling.classList.replace("d-block" , "d-none")
     

    return true;
  
  } else {
    inputElement.classList.add("is-invalid");
    inputElement.classList.remove("is-valid");
       inputElement.nextElementSibling.classList.replace("d-none" , "d-block")
    return false;
  }
}