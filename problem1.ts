import * as fs from 'fs';

function solve() {
    const input = fs.readFileSync("input.txt", "utf8");
    const splitInput: string[] = input.replace(/[\[\]]/g, "").split(/[\s]+/);
    const numSet = new Set<number>();

    for(let i = 0; i < splitInput.length; i++) {
        let curr: number = pressButton(0, splitInput[i]);
        numSet.add(curr)
        for(let j = 0; j < splitInput.length; j++) {
            const tempJ = curr
            curr = pressButton(curr, splitInput[j])
            numSet.add(curr)
            for(let k = 0; k < splitInput.length; k++) {
                const tempK = curr
                curr = pressButton(curr, splitInput[k])
                numSet.add(curr)
                curr = tempK
            }
            curr = tempJ
        }
    }
    let sum = 0;
    for(const num of numSet) {
        sum += num
    }
    console.log(sum);
}

function pressButton(curr: number, button: string): number {
    if(button[0] === "*") {
        return curr * parseInt(button.substring(1))
    } else if(button[0] === "/") {
        return Math.floor(curr / parseInt(button.substring(1)))
    } else if(button[0] === "o") {
        return parseInt(curr.toString(8))
    } else if(button[0] === "b") {
        return Math.floor(curr / 10)
    } else if(button[1] === "-") {
        return parseInt(curr.toString().replace(new RegExp(button[0], "g"), button[3]))
    } else {
        return (curr * 10) + parseInt(button[0])
    }
}

solve();
