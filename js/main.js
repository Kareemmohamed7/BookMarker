

let websiteName = document.getElementById("websiteName");
let websiteUrl = document.getElementById("websiteUrl");
// let websiteContainer = []
let websiteContainer ;



if(localStorage.getItem("Websites") == null ){
    websiteContainer = [];
}else{
    websiteContainer = JSON.parse(localStorage.getItem("Websites"))
    displayWebsite()
}


// addWebsite
function addWebsite(){
    let website = {
        wName:websiteName.value,
        wUrl:websiteUrl.value,
    }

    websiteContainer.push(website)
    
    localStorage.setItem("Websites" , JSON.stringify(websiteContainer))
    displayWebsite()
    clearValue()
    console.log(websiteContainer);
}


// displayWebsite
function displayWebsite(){
    let websiteList =""
    for(let i=0 ; i<websiteContainer.length ; i++){
        websiteList += `
        <tr>

            <td>${websiteContainer[i].wName}</td>
            <td> <a href="https://${websiteContainer[i].websiteUrl}" target="_blank" ><i class="btn btn-warning"></i>Visit</i> </a> </td>
            <td> <button class="btn btn-danger mt-4" onclick="deleteRow(${i})"> Delete </button></td>
        
            </tr>

        
        `
    }
    document.getElementById("tBody").innerHTML = websiteList ; 

}

{/* <td>${websiteContainer[i].wUrl}</td> */}

    //  clearValue
function clearValue(){
    websiteName.value = ""
  websiteUrl.value = ""
}


// DeleteRow
function deleteRow(i){
    websiteContainer.splice(i , 1 );
    localStorage.setItem("Websites" , JSON.stringify(websiteContainer))

    displayWebsite()
}












