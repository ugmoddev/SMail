async function read(data){
    
}
chrome.runtime.onMessage.addListener(function(msg, sender, sendResponse) {
    if(msg.name=='read'){
        read(msg.data);
    }
    sendResponse({status: 'ok'});
});


