"use strict";

let size = 8;
for (let row = 1; row <= size; row = row + 1) {
	let rowBuilder = "";
	for (let col = 1; col <= size; col = col + 1) {
		let position = row + col;
	  if (position % 2 == 0) {
	  	rowBuilder = rowBuilder + " ";
	  } else {
	  	rowBuilder = rowBuilder + "#";
	  }
	}
	console.log(rowBuilder);
}
