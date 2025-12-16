import "./index.css";
import IMG_URL from "./assets/js.png";

const title = document.createElement('h1');
title.textContent = 'I love JavaScript';

const img = document.createElement('img');
img.src = IMG_URL;

document.body.append(title, img);

console.log('Hello world');
