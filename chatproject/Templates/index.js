async function LoadUser(){
    try{
        const res = await fetch('http://127.0.0.1:8000/getallusers',{

        });

        if (!res.ok){
            alert("Failed to fetch Users");
            return;
        }
        const data= await res.json()
        let html = "";
        data.forEach(user => {
            html += `<p style="cursor:pointers; color:blue;" onclick="createroom(${user.id})">${user.username}</p>`
        });

        document.getElementById('users').innerHTML= html;

    }catch(error){
        
    }
}

async function createroom(UserId) {
    const csrftoken= getCookie('csrftoken');
    const res = await fetch('http://127.0.0.1:8000/createroom/',{
        method : "POST",
        credentials : "include",
        headers : {
            "Content-Type" : "application/json",
            "X-CSRFToken" : csrftoken

        },
        body : JSON.stringify({
            "user.id" : Userid
        })
    });
    const data = await res.json()
    console.log(data.room)
    localStorage.setItem("roomid" , JSON.stringify(data.room.id));
    window.location.href='message.html';

    


}
LoadUser()