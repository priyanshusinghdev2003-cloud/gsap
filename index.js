// gsap.to("#box1", {
//   x: 500,
//   duration: 2,
//   delay: 2,
//   rotation: 360,
// });

// gsap.to("#box2", {
//   x: 500,
//   duration: 2,
//   delay: 4,
//   rotation: 360,
//   backgroundColor: "yellow",
// });

// gsap.to("#box3", {
//   x: 500,
//   duration: 2,
//   delay: 6,
//   rotation: 360,
//   backgroundColor: "blue",
//   borderRadius: "50%",
// });

let tl = gsap.timeline();
tl.to("#box1", {
  x: 500,
  duration: 2,
  delay: 2,
  rotation: 360,
});
tl.to("#box2", {
  x: 500,
  duration: 2,
  delay: 2,
  rotation: 360,
});
tl.to("#box3", {
  x: 500,
  duration: 2,
  delay: 2,
  rotation: 360,
  borderRadius: "50%",
});

tl.to("h2 span", {
  opacity: 0,
  y: -50,
  duration: 1,
  stagger: 0.1,
});
