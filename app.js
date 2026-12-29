const notice = document.getElementById("notice");
function showNotice(){ notice.showModal(); }
document.getElementById("addBot").addEventListener("click", showNotice);
document.getElementById("addBotEmpty").addEventListener("click", showNotice);
document.getElementById("closeNotice").addEventListener("click", () => notice.close());