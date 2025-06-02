"use strict";

function isEven(number) {
	if (number == 1) { return false; }
	if (number == 0) { return true; }
	isEven(number - 2);
}

console.log(isEven(12));
