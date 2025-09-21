let movies = [
    {
        name: "Falcon and the Winter Soldier",
        des: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Provident sequi sit sapiente. Iste libero illum ipsam itaque sint quod, tenetur fugit quisquam earum modi, molestiae hic vel aperiam nulla aspernatur.",
        image: "slider 2.png"
    },
    {
        name: "Loki",
        des: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Provident sequi sit sapiente. Iste libero illum ipsam itaque sint quod, tenetur fugit quisquam earum modi, molestiae hic vel aperiam nulla aspernatur.",
        image: "slider 1.png"
    },
    {
        name: "WandaVision",
        des: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Provident sequi sit sapiente. Iste libero illum ipsam itaque sint quod, tenetur fugit quisquam earum modi, molestiae hic vel aperiam nulla aspernatur.",
        image: "slider 3.png"
    },
    {
        name: "Raya and the Last Dragon",
        des: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Provident sequi sit sapiente. Iste libero illum ipsam itaque sint quod, tenetur fugit quisquam earum modi, molestiae hic vel aperiam nulla aspernatur.",
        image: "slider 4.png"
    },
    {
        name: "Luca",
        des: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Provident sequi sit sapiente. Iste libero illum ipsam itaque sint quod, tenetur fugit quisquam earum modi, molestiae hic vel aperiam nulla aspernatur.",
        image: "slider 5.png"
    }
];

const cc = document.querySelector('.cc');
let sliders = [];
let slideIdx = 0;

const createSlide = () => {
    if (slideIdx >= movies.length) {
        slideIdx = 0;
    }

    let slide = document.createElement('div');
    var imgElement = document.createElement('img');
    let content = document.createElement('div');
    let h1 = document.createElement('h1');
    let p = document.createElement('p');

    imgElement.src = movies[slideIdx].image;
    
    imgElement.appendChild(document.createTextNode(''));
    h1.appendChild(document.createTextNode(movies[slideIdx].name));
    p.appendChild(document.createTextNode(movies[slideIdx].des));
    content.appendChild(h1);
    content.appendChild(p);
    slide.appendChild(imgElement);
    cc.appendChild(slide);

    slide.className = 'slider';
    content.className = 'slide-content';
    h1.className = 'movie-title';
    p.className = 'movie-des';

    sliders.push(slide);

    if (sliders.length > 1) {
        sliders[0].style.marginLeft = `calc(-${100 * (sliders.length - 1)}% - ${30 * (sliders.length - 1)}px)`;
    }

    slideIdx++;
};

// Create initial slides
for (let i = 0; i < 3; i++) {
    createSlide();
}

// Set interval to create new slides every 3 seconds
setInterval(() => {
    createSlide();
}, 3000);