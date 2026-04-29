 const form = document.getElementById("form").addEventListener("submit",function(e){
    e.preventDefault();


    const num = document.getElementById("num").value
    const conpass = document.getElementById("conpass").value


    const lognum = localStorage.getItem("num");
    const logpass = localStorage.getItem("password");

    if(num===""||conpass===""){
        alert("FILL THE ALL FEILDS")
    }
    else if(num===lognum && conpass===logpass){
        alert("LOGIN SUCCESSFULL")
        window.location="main.html"
    }
    else if(num!=lognum){
        alert("INCORRECT NUMBER")
    }
    else{
        alert("INCORRECT PASSWORD")
    }
    document.getElementById("form").reset();


 })