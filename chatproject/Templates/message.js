checklogin()

const roomid=localStorage.getitem('roomid')
if (!roomid){
    alert("No Room is Selected");
    window.location.href='index.html';
}

async function LoadMessage(){
    try{
       const res= await fetch(`http://127.0.0.1:8000/getmessage/${room_id}`,{
         credentials : "include"
       });
       if (!res.ok) return;

       const data = await res.json()
       let html = ''
       data.forEach(msg => {
        html += `<p><b>${msg.sender_username}</b>${msg.text}</p>`;
       });
       document.getElementById('message').innerHTML = html;

    }catch(error){

    }
}

async function PostMessage() {
    
    
}
setInterval(LoadMessage , 2000)