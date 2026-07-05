var key='85c0287154msh55bbcae0f065001p12e225jsn7770b94568bb';

function copyText(str) {
    var myTemporaryInputElement = document.createElement("input");
    myTemporaryInputElement.type = "text";
    myTemporaryInputElement.value = str;
    document.body.appendChild(myTemporaryInputElement);
    myTemporaryInputElement.select();
    document.execCommand("Copy");
    document.body.removeChild(myTemporaryInputElement);
}

const btnCopy = document.querySelector('#btnCopy');
btnCopy.addEventListener('click', function(){
    copyText(document.querySelector('#email').innerHTML);
    btnCopy.innerHTML='Copied!';
    setTimeout(()=>{
        btnCopy.innerHTML='Copy';
    },600);
});

async function get(btnRandom){
    btnRandom.innerHTML='Creating...';
    document.querySelector('#email').innerHTML = '...';

    let res = await fetch('https://temporary-email3.p.rapidapi.com/get?username=random&domain=random.com&rapidapi-key='+key);
    let data = await res.json();
    var email = data.items;
    email.messages =[];
    var emails =[];
    emails.push(email);

    localStorage.setItem('emails', JSON.stringify(emails))

    init();

    btnRandom.innerHTML='Random';
}
const btnRandom = document.querySelector('#btnRandom');
btnRandom.addEventListener('click', function(){
    get(this);
});

async function check(btnCheck){
    btnCheck.innerHTML=`<svg class="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
</svg> `;
    var emails = JSON.parse(localStorage.getItem('emails'));
    if(emails!=null && emails.length>0){
        let res = await fetch('https://temporary-email3.p.rapidapi.com/check?email='+emails[0].email+'&timestamp='+emails[0].timestamp+'&rapidapi-key='+key);
        let data = await res.json();
        emails[0].messages = data.items;
        
        localStorage.setItem('emails', JSON.stringify(emails));
        
    }

    showMessage();

    btnCheck.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 font-bold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
</svg>`;

}

async function readMessage(){
    var emails = localStorage.getItem('emails');
    // b64 = btoa(unescape(encodeURIComponent(emails)));
    // console.log(b64);
    // chrome.runtime.sendMessage(
    //     { 
    //         name: 'read',
    //         data: JSON.parse(emails)
    //     }, 
    //     tabId => {}
    // )
}

async function showMessage(){
    var emails = JSON.parse(localStorage.getItem('emails'));
   
    var list ='';
    if(emails!=null && emails.length>0){
        for(var i=0; i<emails[0].messages.length; i++){
            var m = emails[0].messages[i];
            var m_html = `<tr><td class="flex py-1"><div class="truncate w-52">`+m.textSubject+`</div> <button id="view_`+i+`" class="text-blue-600" ><a target="_blank" href="https://smailpro.com/message/`+m.textTo+`\\`+m.mid+`" >view</a></button></td></tr>`;
            list+=m_html;
        }
        document.querySelector('#messages').innerHTML=list;

        for(var i=0; i<emails[0].messages.length; i++){
            const btnRead = document.querySelector('#view_'+i);
            btnRead.addEventListener('click', function(){
                readMessage();
            });
        }

    }
    
}

const btnCheck = document.querySelector('#btnCheck');
btnCheck.addEventListener('click', function(){
    check(this);
});

async function init(){
    if(localStorage.getItem('emails')){
        var emails = JSON.parse(localStorage.getItem('emails'));
        document.querySelector('#email').innerHTML=emails[0].email;
        showMessage();
    }else{
        get(document.querySelector('#btnRandom'));
    }
}
init();


