"use strict";

function countBs(string) {
	let total = 0;
	for (let index = 0; index < (string.length - 1); index = index + 1) {
		if (string[index] == "B") {
		  total += 1;
		}
	}
	return total;
}

function countChars(string, pattern) {
	let total = 0;
	for (let index = 0; index < (string.length - 1); index = index + 1) {
		if (string[index] == pattern) {
		  total += 1;
		}
	}
	return total;
}

function countBs2(string) {
	return countChars(string, "B");
}

console.log(countBs("ButterBananaBread"));
console.log(countBs2("ButterBananaBread"));
