const nav = document.getElementsByTagName('nav')[0];
const linkList = nav.getElementsByTagName("a");

for (const link of linkList) {
    link.addEventListener("click",(e)=>{
        e.preventDefault()
        let destination = e.target.getAttribute('href');
    document.querySelector(destination).scrollIntoView({
        behavior: 'smooth'
        });
    })
}