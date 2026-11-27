//HTML要素を取得
const button  = document.getElementById("btn");
const input   = document.getElementById("inputText")
const list    = document.getElementById("taskList")

//ボタンがクリックされた時
button.addEventListener("click", function() {
  if (input.value !=="") {
    const item = document.createElement("li");
    const taskText = document.createElement("span");
    taskText.textContent = input.value;
    item.appendChild(taskText);

    taskText.addEventListener("click",function() {
    taskText.classList.toggle("completed");
    });

    //削除ボタンの追加
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除"
    deleteButton.classList.add("delete-btn")
    
    item.appendChild(deleteButton);
    deleteButton.addEventListener("click", function(){
      item.remove();
    });
    
    
    //うち終わったら、空欄化
    list.appendChild(item);
    input.value = "";
}
});



