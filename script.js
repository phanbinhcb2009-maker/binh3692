const btn = document.getElementById("btn");
const text = document.getElementById("text");

btn.addEventListener("click", function () {
  if (text.innerText === "Đây là web đầu tiên của tôi") {
    text.innerText = "Bạn vừa bấm nút thành công";
    btn.innerText = "Bấm lại lần nữa";
  } else {
    text.innerText = "Đây là web đầu tiên của tôi";
    btn.innerText = "Bấm vào đây";
  }
});