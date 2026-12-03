import * as fs from 'fs';

function solve() {
    const input = fs.readFileSync("input.txt", "utf8");
    let steps = 0;
    const counts: {[key: string]: number} = {
        "r": 0,
        "o": 0,
        "y": 0,
        "g": 0,
        "b": 0,
        "v": 0,
    }
    for(let i = 0; i < input.length; i++) {
        counts[input.charAt(i)]++
    }
    // Subtract for transition steps
    steps = (counts["r"] * 6) +
        (counts["v"] * 6) +
        (counts["b"] * 6) +
        (counts["g"] * 6) +
        (counts["y"] * 6) +
        (counts["o"] * 6) - 5;
    console.log(steps);
}

solve();
