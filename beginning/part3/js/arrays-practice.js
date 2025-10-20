'use strict';
// CS648 Assignment 7 — Part 3

// 1) five favorites; log second
const movies1 = ["Inception", "Interstellar", "Whiplash", "Spirited Away", "The Dark Knight"];
console.log("Second movie:", movies1[1]);

// 2) constructor with length 5; show first
const movies2 = new Array(5);
movies2[0] = "Arrival";
movies2[1] = "Parasite";
movies2[2] = "Her";
movies2[3] = "Coco";
movies2[4] = "Amélie";
console.log("First movie:", movies2[0]);

// 3) insert at 3rd (index 2); log length => 6
const movies3 = movies2.slice();
movies3.splice(2, 0, "The Truman Show");
console.log("Length after insert:", movies3.length);

// 4) literal 5; delete first; show array (first becomes undefined)
let movies4 = ["Up", "Inside Out", "Gladiator", "City of God", "Ratatouille"];
delete movies4[0];
console.log("After delete:", movies4, "index0:", movies4[0]);

// 5) literal 7; for loop
const movies5 = ["Dune", "Gravity", "Memento", "The Matrix", "Oldboy", "Toy Story", "Skyfall"];
for (let i = 0; i < movies5.length; i++) {
  console.log(`${i + 1}. ${movies5[i]}`);
}

// 6) for-in loop
for (const i in movies5) {
  console.log(`for-in ${Number(i) + 1}. ${movies5[i]}`);
}

// 7) for-in sorted
const sorted7 = movies5.slice().sort();
for (const i in sorted7) {
  console.log(`sorted ${Number(i) + 1}. ${sorted7[i]}`);
}

// 8) liked vs leastFav — match spacing "Movies I like:" + blank line, then items, then blank line then header
const liked = ["Interstellar", "The Social Network", "Gladiator", "Ratatouille", "Capernaum"];
const leastFavMovies = ["Movie 43", "Cats", "Dragonball Evolution"];
console.log("Movies I like:\n");
liked.forEach(m => console.log(m));
console.log("\nMovies I regret watching:\n");
leastFavMovies.forEach(m => console.log(m));

// 9) concat + reverse sorted
const moviesMerged = liked.concat(leastFavMovies).sort().reverse();
console.log("Reverse sorted:", moviesMerged);

// 10) last item only
console.log("Last item:", moviesMerged[moviesMerged.length - 1]);
