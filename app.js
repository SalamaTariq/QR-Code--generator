function generate(){
    const input=document.getElementById('text').value;
    if(!input)return alert("Enter Your Text Or URL");
    const qrImg= ` https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(input)}`;
   
    document.getElementById("qrBox").innerHTML=`<img src="${qrImg}"alt="QR Code">`;
}
