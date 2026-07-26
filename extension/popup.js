const status =
document.getElementById("status");

chrome.storage.local.get(
    "synapauseUser",
    (result)=>{
        const user =
        result.synapauseUser;

        if(user){
            status.textContent =
            "Hello, " +
            user.username;
        }

        else{
            status.textContent =
            "Not Logged In";
        }
    }
);

document
.getElementById("dashboard")
.addEventListener("click",()=>{
    window.open(
        "https://altheavica.github.io/Synapause-Web/home.html",
        "_blank"
    );
});