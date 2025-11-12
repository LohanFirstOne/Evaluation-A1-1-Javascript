function rankUpElo(level, isWin) {
	if ((isWin = true)) {
		return level + 0.2 * 100;
	} else {
		return level - 0.25 * 100;
	}
}

console.log(rankUpElo(10, false)); // 7.5
console.log(rankUpElo(5, true)); // 6
