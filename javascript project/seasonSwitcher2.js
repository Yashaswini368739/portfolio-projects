let seasonSmallImageElement = document.getElementById("seasonSmallImage")
let seasonMediumImageElement = document.getElementById("seasonMediumImage")
let smallspring = "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-spring-xs-img.png";
let medspring = "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-spring-md-img.png";
let smallsummer = "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-summer-xs-img.png";
let medsummer = "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-summer-md-img.png";
let smallautumn = "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-autumn-xs-img.png";
let medautumn = "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-autumn-md-img.png";
let smallwinter = "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-winter-xs-img.png";
let medwinter = "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-winter-md-img.png";

function changeSeasonToSpring() {
    seasonSmallImageElement.src = smallspring;
    seasonMediumImageElement.src = medspring;
}

function changeSeasonToSummer() {
    seasonSmallImageElement.src = smallsummer;
    seasonMediumImageElement.src = medsummer;
}

function changeSeasonToAutumn() {
    seasonSmallImageElement.src = smallautumn;
    seasonMediumImageElement.src = medautumn;
}

function changeSeasonToWinter() {
    seasonSmallImageElement.src = smallwinter;
    seasonMediumImageElement.src = medwinter;
} 

