const headingFont = 'Poppins';
const bodyFont = 'Inter';
const yellow = '#f5db6d';
const blue = '#18a7ff';
const orange = '#fc7941';
const purple = '#6c30de';
const green = '#9bba00';
const text = '#2d2c2d';
const white = '#FFFFFF';

const star = document.querySelector('.star');

star.width = 400;
star.height = 400;

const ctx = star.getContext('2d');

ctx.fillStyle = text;
ctx.fillRect(338, 5, 50, 50);
ctx.fillStyle = text;
ctx.fillRect(346, 16, 50, 50);
ctx.fillStyle = orange;
ctx.fillRect(342, 10, 50, 50);

ctx.beginPath();
ctx.fillStyle = text;
ctx.arc(380, 327, 35, Math.PI * 1.7, Math.PI * 2.7, true);
ctx.closePath();
ctx.fill();

ctx.beginPath();
ctx.fillStyle = purple;
ctx.arc(375, 322, 35, Math.PI * 1.7, Math.PI * 2.7, true);
ctx.strokeStyle = yellow;
ctx.closePath();
ctx.fill();
ctx.lineWidth = 6;
ctx.stroke();

const box = document.querySelector('.box');

box.width = 350;
box.height = 400;

const boxCtx = box.getContext('2d');

boxCtx.fillStyle = 'black';
boxCtx.fillRect(13, 32, 295, 295);

// End of ctx

const years = document.querySelector('.creative .image .years');

years.width = "200";
years.height = "200";

const yrCtx = years.getContext('2d');

yrCtx.beginPath();
yrCtx.moveTo(150, 30);
yrCtx.lineTo(30, 150);
yrCtx.lineTo(60, 180);
yrCtx.lineTo(180, 60);
yrCtx.fillStyle = orange;
yrCtx.fill();

// border
yrCtx.beginPath();
yrCtx.moveTo(180, 60);
yrCtx.lineTo(185, 65);
yrCtx.lineTo(65, 185);
yrCtx.lineTo(60, 180);
yrCtx.fillStyle = text;
yrCtx.fill();

//end of yrCtx

// divider

const divider = document.querySelector('.divider canvas');

divider.width = window.innerWidth;
divider.height = 120;

const dctx = divider.getContext('2d');

dctx.beginPath();
dctx.moveTo(0, 50);
dctx.lineTo(window.innerWidth - 100, 50);
dctx.strokeFill = text;
dctx.stroke();
dctx.closePath();

dctx.beginPath();
dctx.fillStyle = purple;
dctx.strokeStyle = text;
dctx.lineTo(window.innerWidth, 20);
dctx.lineTo(window.innerWidth - 100, 50);
dctx.lineTo(window.innerWidth, 120);
dctx.lineWidth = 4;
dctx.fill();
dctx.stroke();

// end of dctx

const charts = document.querySelector('.charts canvas');

charts.width = 296;
charts.height = 100;

const cctx = charts.getContext('2d');

cctx.beginPath();
cctx.fillStyle = orange;
cctx.arc(148, 59, 30, 0, Math.PI * 1.3, false);
cctx.lineTo(148, 59);
cctx.fill();
cctx.strokeStyle = orange;
cctx.stroke();
cctx.closePath();

cctx.beginPath();
cctx.fillStyle = text
cctx.arc(148, 59, 30, Math.PI * 1.3, 0, false);
cctx.lineTo(148, 59);
cctx.fill();
cctx.strokeStyle = text;
cctx.stroke();
cctx.closePath();

// end of cctx

const review = document.querySelector('.review .words div canvas');

review.width = 200;
review.height = 200;

const rctx = review.getContext('2d');

rctx.fillStyle = purple; 
rctx.fillRect(50, 115, 135, 32);
rctx.beginPath();
rctx.moveTo(50, 147);
rctx.lineTo(185, 147);
rctx.strokeStyle = text;
rctx.lineWidth = 5;
rctx.stroke();
rctx.closePath();

rctx.beginPath();
rctx.lineWidth = 1;
rctx.moveTo(50, 115);
rctx.lineTo(185, 115);
rctx.lineTo(185, 147);
rctx.lineTo(50, 147);
rctx.lineTo(50, 115);
rctx.stroke();