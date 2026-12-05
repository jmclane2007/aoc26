import * as fs from 'fs';

function solve() {
    const input = fs.readFileSync("input.txt", "utf8");
    const splitInput: string[] = [input.replace(/\s+/g, "")];
    let instructionCount = 0;
    console.log(splitInput[0])
    for(let i = 0; i < splitInput.length; i++) {
        // Check each length to see if it can work
        const curr = splitInput[i].split("");
        for(let j = 1; j <= curr.length; j++) {
            const testMatch = Array.from(curr.slice(0,j))
            if(testLength(curr, testMatch)) {
                instructionCount += j
                break;
            }
        }
    }
    
    console.log(instructionCount);
}

function testLength(curr: string[], testMatch: string[]) {
    for(let i = 0; i < curr.length; i++) {
        const testChar = testMatch[i % testMatch.length]
        if(curr[i] === "?") {
            continue;
        } else if(testChar === "?") {
            testMatch[i % testMatch.length] = curr[i]
        } else if(curr[i] !== testMatch[i % testMatch.length]) {
            return false;
        }
    }
    return true;
}

solve();
