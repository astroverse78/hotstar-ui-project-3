const form = document.getElementById("form").addEventListener("submit",function(e){
    e.preventDefault();

    const num = document.getElementById("num").value
    const pass = document.getElementById("pass").value
    const conpass = document.getElementById("conpass").value
   

    if(num===""||pass===""||conpass===""){
        alert("FILL ALL THE FEILDS")
    }else if(pass.length<8){            
        alert("Password Must Be At least 8 Characters") 
    }
    else if(pass.length>=9){            
        alert("Password Must Be 8 Characters") 
    }
    else if(pass!=conpass){            
        alert("PASSWORD INVALID")
    }
    else{       
       alert("SIGNUP SUCCESFULL")    
       window.location="login.html"         
       localStorage.setItem("num",num)
       localStorage.setItem("password",conpass) 
    }  
    document.getElementById("form").reset()   
})








// const lognum = localStorage.getItem("num")
//      const logpass = localStorage.getItem("conpass")