

// var
let likeCount = 0;
let dislikeCount = 0;
let comments = [];


//  Helper Functions   
function setCookie(name, value, days) {
  let expires = "";
  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + (days*24*60*60*1000));
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + (value || "")  + expires + "; path=/";
}

function getCookie(name) {
  const value = "; " + document.cookie;
  const parts = value.split("; " + name + "=");
  if (parts.length === 2) return parts.pop().split(";").shift();
}

function eraseCookie(name) { document.cookie = name+'=; Max-Age=-99999999;'; }



//  Load previous  cookies 
window.onload = function() {
  const likeCookie = getCookie("likes");
  const dislikeCookie = getCookie("dislikes");
  const choiceCookie = getCookie("choice");
  const commentCookie = getCookie("comments");

  if (likeCookie) likeCount = parseInt(likeCookie);
  if (dislikeCookie) dislikeCount = parseInt(dislikeCookie);
  if (commentCookie) comments = JSON.parse(commentCookie);

  document.getElementById("likeCount").textContent = likeCount;
  document.getElementById("dislikeCount").textContent = dislikeCount;
  comments.forEach(addCommentToList);

  if (choiceCookie) disableVoting(); 
};

//  Event Handlers 
document.getElementById("likeBtn").onclick = function() {
  if (!getCookie("choice")) {
    likeCount++;
    setCookie("likes", likeCount, 7);
    setCookie("choice", "like", 7);
    document.getElementById("likeCount").textContent = likeCount;
    disableVoting();
  } else {
    alert("You already voted!");
  }
};

document.getElementById("dislikeBtn").onclick = function() {
  if (!getCookie("choice")) {
    dislikeCount++;
    setCookie("dislikes", dislikeCount, 7);
    setCookie("choice", "dislike", 7);
    document.getElementById("dislikeCount").textContent = dislikeCount;
    disableVoting();
  } else {
    alert("You already voted!");
  }
};

document.getElementById("submitComment").onclick = function() {
  const comment = document.getElementById("commentInput").value.trim();
  if (!comment) return;
  
  if (!getCookie("commented")) {
    comments.push(comment);
    setCookie("comments", JSON.stringify(comments), 7);
    setCookie("commented", "true", 7);
    addCommentToList(comment);
    document.getElementById("commentInput").value = "";
  } else {
    alert("You already commented!");
  }
};
document.getElementById("clearC").onclick = function() {
    document.getElementById("commentInput").value = "";
}

document.getElementById("resetBtn").onclick = function() {
  if (confirm("Are you sure you want to reset everything?")) {
    eraseCookie("choice");
    eraseCookie("commented");
    eraseCookie("likes");
    eraseCookie("dislikes");
    eraseCookie("comments");
    likeCount = 0;
    dislikeCount = 0;
    comments = [];
    document.getElementById("likeCount").textContent = 0;
    document.getElementById("dislikeCount").textContent = 0;
    document.getElementById("commentList").innerHTML = "";
    enableVoting();
  }
};

//  Helper Functions 
function addCommentToList(comment) {
  const li = document.createElement("li");
  li.textContent = comment;
  document.getElementById("commentList").appendChild(li);
}

function disableVoting() {
  document.getElementById("likeBtn").disabled = true;
  document.getElementById("dislikeBtn").disabled = true;
}

function enableVoting() {
  document.getElementById("likeBtn").disabled = false;
  document.getElementById("dislikeBtn").disabled = false;
}