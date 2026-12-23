const c=document.createElement('canvas'),x=c.getContext('2d');document.body.append(c);Object.assign(c.style,{position:'fixed',inset:0,zIndex:-1});
const fit=()=>{c.width=innerWidth;c.height=innerHeight};fit();addEventListener('resize',fit);
const img=new Image;img.src='https://opengameart.org/sites/default/files/styles/medium/public/flare_0_0.png';
const ps=Array.from({length:100},()=>({x:Math.random()*c.width,y:Math.random()*c.height,s:8+Math.random()*24,v:0.5+Math.random()*1.5,w:(Math.random()-.5)*.6,o:Math.random(),f:.01+Math.random()*.02,d:Math.random()<.5?-1:1}));
function animate(){x.clearRect(0,0,c.width,c.height);for(const p of ps){p.y+=p.v;p.x+=p.w;if(p.y>c.height+p.s){p.y=-p.s;p.x=Math.random()*c.width}if(p.x<-p.s)p.x=c.width+p.s;if(p.x>c.width+p.s)p.x=-p.s;p.o+=p.f*p.d;if(p.o<=0||p.o>=1){p.o=Math.max(0,Math.min(1,p.o));p.d*=-1}if(img.complete){x.globalAlpha=p.o;x.drawImage(img,p.x-p.s/2,p.y-p.s/2,p.s,p.s)}}x.globalAlpha=1;requestAnimationFrame(animate)}animate();

const box = document.querySelector(".corners");
const image = 'url("https://upload.wikimedia.org/wikipedia/commons/3/3f/Joseph_Watson_ornamental_corner_19.svg")';
const positions = [
  ["top", "left", ""],
  ["top", "right", "scaleX(-1)"],
  ["bottom", "right", "scale(-1)"],
  ["bottom", "left", "scaleY(-1)"]
];

box.style.position = "relative";

(async () => {
  const box = document.querySelector(".corners");
  const url = "https://upload.wikimedia.org/wikipedia/commons/3/3f/Joseph_Watson_ornamental_corner_19.svg";
  const svg = await (await fetch(url)).text();
  const colored = svg
    .replace(/(fill|stroke)="[^"]*"/g, '$1="#0054e3"')
    .replace(/(fill|stroke):[^;}"]+/g, "$1:#0054e3");
  const image = `url("data:image/svg+xml,${encodeURIComponent(colored)}")`;
  const positions = [
    ["top", "left", ""], ["top", "right", "scaleX(-1)"],
    ["bottom", "right", "scale(-1)"], ["bottom", "left", "scaleY(-1)"]
  ];

  box.style.position = "relative";
  positions.forEach(([v, h, flip]) => {
    const corner = document.createElement("span");
    Object.assign(corner.style, {
      position: "absolute", width: "64px", height: "64px",
      [v]: "5px", [h]: "5px",
      background: `${image} center / contain no-repeat`,
      transform: flip
    });
    box.appendChild(corner);
  });
})();
