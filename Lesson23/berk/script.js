const containerDiv = document.getElementById("container");

fetch("https://jsonplaceholder.typicode.com/posts/")
  .then((response) => response.json())
  .then((posts) => {
    for (const post of posts) {
      const newTitle = document.createElement("h2");
      newTitle.textContent = post.title;
      const newText = document.createElement("p");
      newText.textContent = post.body;
      const newArticle = document.createElement("article");
      newArticle.appendChild(newTitle);
      newArticle.appendChild(newText);
      containerDiv.appendChild(newArticle);
      newArticle.classList.add("card");
      newTitle.classList.add("textTitle");
    }
  });

/* 
name {
title:'at nam consequatur ea labore ea harum',
body: 'cupiditate quo est a modi nesciunt soluta\n' +
      'ipsa voluptas error itaque dicta in\n' +
      'autem qui minus magnam et distinctio eum\n' +
      'accusamus ratione error aut'
}

*/
