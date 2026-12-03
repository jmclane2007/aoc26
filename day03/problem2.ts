import * as fs from 'fs';

function solve() {
    const input = fs.readFileSync("input.txt", "utf8");
    const grid: string[] = input.split(/\s+/);
    const spots = [];
    let spotcount = 0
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
            for(let k = i; k < spots.length; k++) {
                for(let l = 0; l < spots[k].length; l++) {
                    if(spots[k][l][1] <= curr[1]) {
                        continue;
                    }
                    const xdist = spots[k][l][1] - curr[1]
                    const ydist = spots[k][l][0] - curr[0]
                    if(curr[0] + ydist >= grid.length || curr[0] + ydist + xdist >= grid.length || curr[1] - ydist < 0) {
                        continue;
                    }
                    if(grid[curr[0] + xdist][curr[1] - ydist] === "#" && grid[curr[0] + ydist + xdist][curr[1] + xdist - ydist] === "#") {
                        squareCount++
                    }
                }
            }
        }
    }
    console.log(squareCount);
}

solve();
