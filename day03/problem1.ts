import * as fs from 'fs';

function solve() {
    const input = fs.readFileSync("input.txt", "utf8");
    const grid: string[] = input.split(/\s+/);
    const spots = [];
    for(let i = 0; i < grid.length; i++) {
        const tempSpots = []
        for(let j = 0; j < grid[i].length; j++) {
            if(grid[i][j] === "#") {
                tempSpots.push([i, j])
            }
        }
        spots.push(tempSpots)
    }
    let squareCount = 0
    for(let i = 0; i < spots.length; i++) {
        for(let j = 0; j < spots[i].length; j++) {
            const curr = spots[i][j];
            for(let k = j + 1; k < spots[i].length; k++) {
                const dist = spots[i][k][1] - curr[1];
                if(curr[0] + dist >= grid.length || curr[1] + dist >= grid[0].length) {
                    continue;
                }
                if(grid[curr[0] + dist][curr[1]] === "#" && grid[curr[0] + dist][curr[1] + dist] === "#") {
                    squareCount++
                }
            }
        }
    }
    console.log(squareCount);
}

solve();
