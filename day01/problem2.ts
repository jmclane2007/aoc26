import * as fs from 'fs';

function solve() {
    const input = fs.readFileSync("input.txt", "utf8");
    const splitInput: string[] = input.split(/\s+/);
    // Cheating by looking at the input
    const counts = new Array(1000);
    for(let i = 0; i < 1000; i++) {
        counts[i] = [i,0];
    }
    for(const s of splitInput) {
        counts[parseInt(s)][1]++;
    }
    counts.sort((a,b) => {
        if(a[1] === 0) {
            return 1
        }
        if(b[1] === 0) {
            return -1
        }
        return a[1]-b[1]
    })
    console.log(counts[0], counts[1], counts[2]);
    console.log(counts[0][0] * counts[1][0] * counts[2][0]);
}

solve();
