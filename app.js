const notice = document.getElementById("notice");
document.getElementById("addBot").addEventListener("click", () => notice.showModal());
document.getElementById("closeNotice").addEventListener("click", () => notice.close());