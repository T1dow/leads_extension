const inputField = document.querySelector(".input");
const btnEl = document.querySelector(".btn");
const listEl = document.querySelector(".unordered__list");
const deleteBtn = document.querySelector(".delete")
const tabBtn = document.querySelector(".tab-btn")
let userUrl = `[]`;
userUrl = JSON.parse(userUrl)
// let tabs = [
//     {url:"https://www.google.com"}
// ]


//  // userUrl.push("hello")
// // console.log(userUrl)
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("userUrl"))
if(leadsFromLocalStorage){
    userUrl = leadsFromLocalStorage;
    console.log(userUrl)
    render(userUrl);
}
//   console.log(leadsFromLocalStorage)
tabBtn.addEventListener("click", function(){
    chrome.tabs.query({active:true, currentWindow:true}, function(tabs){
    userUrl.push(tabs[0].url);
    localStorage.setItem("userUrl", JSON.stringify(userUrl));
    render(userUrl)
    })
    
})
deleteBtn.addEventListener("dblclick",function(){
    console.log("double click")
    localStorage.clear()
    userUrl  =[];
    render(userUrl);
})

btnEl.addEventListener("click", function () {
const Ttext = inputField.value.trim();
if (Ttext === "") {
    return;
  } else {
    userUrl.push(Ttext);
  }
 localStorage.setItem("userUrl", JSON.stringify(userUrl))

  
  render(userUrl)
  

  
  
 
  
  // inputField.value = "";
});

function render(leads){
     
  listEl.innerHTML = "";

  for (i = 0; i < leads.length; i++) {
    // listEl.innerHTML += "<li>" + userUrl[i] + "</li>";
    listEl.innerHTML += `<li><a href=${leads[i]} target = "_blank">${leads[i]}</a></li>`
  }
  inputField.value = "";
  inputField.focus();
}