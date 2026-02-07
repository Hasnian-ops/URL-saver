let myLeads = []
const inputEl = document.getElementById("input-el")
const ulEl = document.querySelector("#ul-el")
let tabBtn = document.getElementById("save-tab")
const deleteBtn = document.getElementById("delete-btn")
const tabs = [{url : "www.google.com"}]
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))

//localStorage.removeItem("myLeads")
console.log(leadsFromLocalStorage)

tabBtn.addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        myLeads.push(tabs[0].url)
        console.log(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        Leads(myLeads)
    })
})


if (leadsFromLocalStorage){
    myLeads = leadsFromLocalStorage
    Leads(myLeads)
}

deleteBtn.addEventListener("dblclick", ()=>{
    console.log("double clicked")
    localStorage.removeItem("myLeads")
    myLeads = []
    Leads(myLeads)
})




let saveBtn = document.getElementById("input-btn")
saveBtn.addEventListener("click", function () {
    myLeads.push(inputEl.value)
    inputEl.value = "" 
    localStorage.setItem("myLeads",JSON.stringify(myLeads))   
    Leads(myLeads)
})
function Leads(myLeads) {
    let listElements = ""
    for (let i = 0; i < myLeads.length; i++) {
        listElements += `<li>
                        <a href='${myLeads[i]}' target = '-blank'>  ${myLeads[i]}  </a>
                    </li>`


    }
    ulEl.innerHTML = listElements
}