// gsap.to("#box1", {
//   duration: 5,
//   x: 200,
//   y: 400,
//   rotation: 360,
//   scale: 2,
//   ease: "power1.inOut",
//   repeat: -1,
//   yoyo: true,
//   backgroundColor: "green",
//   borderRadius: "50%",
// });

// gsap.to("#box2", {
//   x: 400,
//   duration: 5,
//   delay: 2,
//   rotation: 270,
// });

gsap.from("h1", {
  opacity: 0,
  duration: 2,
  y: 100,
  ease: "power1.inOut",
  stagger: 1,
});
gsap.to("#box", {
  duration: 2,
  x: 500,
  delay: 2,
  rotation: 360,
  repeat: -1,
  yoyo: true,
});
