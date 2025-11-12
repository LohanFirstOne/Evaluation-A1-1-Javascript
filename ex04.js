function dateToSeconds(days, hours, minutes, seconds) {
	let d = days;
	let h = hours;
	let m = minutes;

	days = d * 24 * 60 * 60;
	hours = h * 60 * 60;
	minutes = m * 60;
	return days + hours + minutes + seconds;
}

console.log(dateToSeconds(0, 1, 3, 2)); // 3782
console.log(dateToSeconds(1, 68, 2, 87)); // 331407
