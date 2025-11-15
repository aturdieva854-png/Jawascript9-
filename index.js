// fetch API
// fetch - это метод который позволяет получить данные с сервера
// fetch возвращает promise (обещание)
// fetch('api/url')
//     .then(response => response.json()) // преобразуем ответ в json
//     .then(json => console.log(json)) // работаем с полученными данными

const img = document.getElementById('cat');
fetch("https://api.thecatapi.com/v1/images/search")
    .then(response => response.json())
    .then(cat => {
        console.log(cat[0].url)
        img.src = cat[0].url;
    })
    
const div = document.querySelector('.cats');
const button = document.querySelector("button");
button.onclick = () => {
    div.innerHTML = "<h3> Loading...</h3>";
    fetch("https://api.thecatapi.com/v1/images/search?limit=10")
        .then(res => res.json())
        .then(cats => {
            console.log(cats);
            div.innerHTML = "";
            for (const cat of cats) {
                div.innerHTML += `<img src="${cat.url}"> <br>`;     
            }

        })
}
fetch("https://api.thecatapi.com/v1/images/search?limit=10")
    .then(res => res.json())
    .then(cats => {
        console.log(cats);
        for (const cat of cats) {
            div.innerHTML += `<img src="${cat.url}"> <br>`;
        }

    })