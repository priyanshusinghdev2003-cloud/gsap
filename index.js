let path = `M 10 80 Q 750 80 1490 80`;
let finalPath = `M 10 80 Q 750 80 1490 80`;

let string = document.querySelector("#string");

string.addEventListener("mousemove", function (dets) {
  console.log(dets.y);
  path = `M 10 80 Q ${dets.x} ${dets.y} 1490 80`;
  gsap.to("#string path", {
    attr: { d: path },
    duration: 0.2,
    ease: "power3.out",
  });
});
string.addEventListener("mouseleave", function () {
  gsap.to("#string path", {
    attr: { d: finalPath },
    duration: 0.8,
    ease: "elastic.out(1, 0.2)",
  });
});
